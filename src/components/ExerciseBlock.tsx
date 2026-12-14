import { useEffect, useMemo, useState } from "react";
import { View, Text, Pressable, TextInput, StyleSheet, type StyleProp, type TextStyle } from "react-native";
import { useScriptKeyboard } from "@/components/ScriptKeyboard";
import type { Exercise } from "@/lib/lessons/types";
import { englishTaughtName, speak, SPANISH_LANG, type SpeechLang } from "@/lib/speech";
import TapText, { isTargetText } from "@/components/TapText";
import { isSpanishText } from "@/lib/spanishVoice";
import { isTargetTask } from "@/lib/lessons/targetTask";
import {
  gradeFillBlank,
  gradeTranslate,
  isWordOrderCorrect,
  optionOrder,
  seededShuffle,
  splitOnBlank,
} from "@/lib/grading";
import { listenFirstAudio } from "@/lib/listenFirst";
import { Dictation, ListenButtons, ListenChoose, Speak, Write } from "@/components/SkillExercises";
import { AnswerCompare } from "@/components/AnswerCompare";
import { RubyLabel } from "@/components/JaRuby";
import { plainJa } from "@/lib/japanese";
import { answerCheckRequest } from "@/lib/answerCheck";
import { checkAnswerWithClaude } from "@/lib/answerCheckClient";
import { accessibilityLang } from "@/lib/a11yLang";

// Word tiles make a sentence: with spaces, except in Japanese.
function joinTiles(words: string[], lang: string): string {
  return words.join(lang.startsWith("ja") ? "" : " ");
}

// Mobile port of the web app's ExerciseBlock -- same grading and option
// shuffling (src/lib/grading.ts, identical in both repos), same "check
// answer -> show correct/incorrect + explanation" interaction model,
// rebuilt with RN primitives instead of DOM/Tailwind.

function Feedback({
  correct,
  explanation,
  lang,
  title,
}: {
  correct: boolean;
  explanation: string;
  lang: SpeechLang;
  title?: string;
}) {
  return (
    <View style={[fb.box, correct ? fb.boxCorrect : fb.boxWrong]}>
      <TapText
        text={title ?? (correct ? "Correct!" : "Not quite.")}
        lang={lang}
        mode="english"
        style={[fb.title, correct ? fb.titleCorrect : fb.titleWrong]}
      />
      <TapText text={explanation} lang={lang} style={fb.body} />
    </View>
  );
}

const fb = StyleSheet.create({
  box: { borderRadius: 8, padding: 10, marginTop: 10 },
  boxCorrect: { backgroundColor: "#16a34a1a" },
  boxWrong: { backgroundColor: "#dc26261a" },
  title: { fontWeight: "600", fontSize: 14 },
  titleCorrect: { color: "#15803d" },
  titleWrong: { color: "#b91c1c" },
  body: { fontSize: 14, color: "#2A1513cc", marginTop: 2 },
});

// Every word of a question is tap-to-hear -- see TapText.
function SpeakableText({
  text,
  lang,
  style,
}: {
  text: string;
  lang: SpeechLang;
  style?: StyleProp<TextStyle>;
}) {
  return <TapText text={text} lang={lang} style={style} />;
}

export default function ExerciseBlock({
  exercise,
  index,
  onAnswered,
  showInlineFeedback = true,
  onChecked,
  hideIndexLabel = false,
  lang = SPANISH_LANG,
  level = "A1",
  listenFirst = false,
}: {
  exercise: Exercise;
  index: number;
  onAnswered?: (correct: boolean) => void;
  // The new step-by-step lesson player shows feedback as a bottom sheet
  // instead of an inline box (and doesn't want the "Question N" label,
  // since its own step header already says "Checkpoint"/"Review"). Both
  // default to the original inline behavior so StoryReaderScreen, which
  // doesn't pass these, is unaffected.
  showInlineFeedback?: boolean;
  // `title`, when set, replaces "Correct!" / "Not quite." (e.g. "Skipped
  // -- not graded." for a skipped speaking exercise).
  // `ungraded` is true for an answer that isn't scored (a skipped speaking
  // item, or writing that couldn't be checked).
  onChecked?: (correct: boolean, explanation: string, title?: string, ungraded?: boolean) => void;
  hideIndexLabel?: boolean;
  // Target language for pronunciation (flashcards/highlighting already
  // pronounce in this same language elsewhere -- see src/lib/speech.ts).
  // Defaults to Spanish so any caller that hasn't been updated yet still
  // gets correct (if not level-accurate) pronunciation rather than none.
  lang?: SpeechLang;
  // CEFR level, for "write" feedback ("A1" ... "C2").
  level?: string;
  // Listen-first mode (see lib/listenFirst.ts): the Spanish is played
  // instead of shown until the learner answers or taps "Show text".
  listenFirst?: boolean;
}) {
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [shownExplanation, setShownExplanation] = useState("");
  const [feedbackTitle, setFeedbackTitle] = useState<string | undefined>(undefined);
  const [revealed, setRevealed] = useState(false);
  const listenAudio = listenFirst ? listenFirstAudio(exercise, lang) : null;
  const hideText = listenAudio !== null && !checked && !revealed;

  // One step per screen, so the hidden Spanish plays as the question
  // appears (es-en Translate already plays its source itself).
  useEffect(() => {
    if (listenAudio && exercise.type !== "translate") speak(listenAudio, lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // `note` is only ever set by FillBlank/Translate's gradeFreeText() --
  // e.g. "correct, but that's a typo" or "correct, but watch the accent"
  // -- and gets folded into the explanation text shown below (both the
  // inline Feedback box and whatever onChecked's caller does with it)
  // rather than needing its own prop threaded through every caller.
  function report(isCorrect: boolean, note?: string, title?: string, ungraded = false) {
    setFeedbackTitle(title);
    setCorrect(isCorrect);
    setChecked(true);
    if (!ungraded) onAnswered?.(isCorrect);
    const baseExplanation = (exercise as { explanation: string }).explanation;
    const explanation = note ? `${note} ${baseExplanation}` : baseExplanation;
    setShownExplanation(explanation);
    onChecked?.(isCorrect, explanation, title, ungraded);
  }

  // A typed answer the grader marked wrong is checked again
  // (answerCheck.ts): another correct answer counts.
  const [checking, setChecking] = useState(false);
  async function reportTyped(isCorrect: boolean, note?: string, typed?: string) {
    if (checking) return;
    const req = isCorrect || typed === undefined ? null : answerCheckRequest(exercise, typed, lang, level);
    if (!req) return report(isCorrect, note);
    setChecking(true);
    const second = await checkAnswerWithClaude(req);
    setChecking(false);
    if (second?.correct) return report(true, second.note || "Also correct.");
    report(false, note ?? second?.note);
  }

  return (
    <View style={s.container}>
      {!hideIndexLabel && <Text style={s.index}>Question {index + 1}</Text>}
      {/* What kind of task this is, as a small chip (decoration only). */}
      <View style={s.kindChip}>
        <Text style={s.kindChipText}>{EXERCISE_KINDS[exercise.type] ?? exercise.type}</Text>
      </View>
      {hideText && listenAudio && (
        <View style={s.listenRow}>
          <Text style={s.listenLabel}>🎧 Listen first</Text>
          <ListenButtons text={listenAudio} lang={lang} />
          <Pressable accessibilityLabel="Show text" accessibilityRole="button" style={s.linkButton} onPress={() => setRevealed(true)}>
            <Text style={s.linkButtonText}>Show text</Text>
          </Pressable>
        </View>
      )}
      {exercise.type === "multiple-choice" && (
        <MultipleChoice
          exercise={exercise}
          checked={checked}
          correct={correct}
          onSubmit={report}
          lang={lang}
          hidden={hideText}
        />
      )}
      {exercise.type === "multi-select" && (
        <MultiSelect exercise={exercise} checked={checked} correct={correct} onSubmit={report} lang={lang} />
      )}
      {exercise.type === "fill-blank" && (
        <FillBlank
          exercise={exercise}
          checked={checked}
          correct={correct}
          onSubmit={reportTyped}
          busy={checking}
          lang={lang}
          hidden={hideText}
        />
      )}
      {exercise.type === "translate" && (
        <Translate
          exercise={exercise}
          checked={checked}
          correct={correct}
          onSubmit={reportTyped}
          busy={checking}
          lang={lang}
          hidden={hideText}
        />
      )}
      {exercise.type === "word-order" && (
        <WordOrder exercise={exercise} checked={checked} correct={correct} onSubmit={report} lang={lang} />
      )}
      {exercise.type === "matching" && (
        <Matching exercise={exercise} checked={checked} correct={correct} onSubmit={report} lang={lang} />
      )}
      {exercise.type === "listen-choose" && (
        <ListenChoose exercise={exercise} lang={lang} checked={checked} submit={report} />
      )}
      {exercise.type === "dictation" && (
        <Dictation exercise={exercise} lang={lang} checked={checked} correct={correct} submit={report} />
      )}
      {exercise.type === "speak" && <Speak exercise={exercise} lang={lang} checked={checked} submit={report} />}
      {exercise.type === "write" && (
        <Write exercise={exercise} lang={lang} level={level} checked={checked} submit={report} />
      )}
      {checked && showInlineFeedback && (
        <Feedback correct={correct} explanation={shownExplanation} lang={lang} title={feedbackTitle} />
      )}
    </View>
  );
}

type SubProps<E> = {
  exercise: E;
  checked: boolean;
  correct: boolean;
  // `typed`: what was typed (fill-blank, translate), for the second check.
  onSubmit: (c: boolean, note?: string, typed?: string) => void;
  lang: SpeechLang;
  // While a typed answer is being checked again.
  busy?: boolean;
  // Listen-first mode: the Spanish is hidden (played instead) for now.
  hidden?: boolean;
};

function MultipleChoice({
  exercise,
  checked,
  onSubmit,
  lang,
  hidden,
}: SubProps<Extract<Exercise, { type: "multiple-choice" }>>) {
  const [selected, setSelected] = useState<number | null>(null);
  // Shown shuffled; `order` holds authored indexes, so selection and
  // grading stay in terms of correctIndex.
  const order = useMemo(() => optionOrder(exercise.question, exercise.options), [exercise.question, exercise.options]);
  return (
    <View>
      {hidden ? (
        <Text style={s.question}>Listen and choose.</Text>
      ) : (
        <SpeakableText text={exercise.question} lang={lang} style={s.question} />
      )}
      <View style={s.options}>
        {order.map((i) => {
          const opt = exercise.options[i];
          const isSelected = selected === i;
          const showState = checked && isSelected;
          return (
            <Pressable accessibilityLabel={plainJa(opt)} accessibilityRole="button"
              key={i}
              disabled={checked}
              // Screen readers: read a Spanish option in Spanish, and say which one is picked.
              accessibilityLanguage={isTargetText(opt, lang) ? accessibilityLang(lang) : undefined}
              accessibilityState={{ selected: isSelected, disabled: checked }}
              onPress={() => {
                // Every option is the target-language vocabulary itself
                // (same reasoning as Matching's pair.left below) --
                // already fully visible before a choice is made, so
                // hearing it doesn't give away the answer. Speaking and
                // selecting on the same tap means every word in a lesson
                // is heard the same way: tap it.
                if (isTargetText(opt, lang)) speak(opt, lang);
                setSelected(i);
              }}
              style={[
                s.option,
                isSelected && s.optionSelected,
                showState && (i === exercise.correctIndex ? s.optionCorrect : s.optionWrong),
                checked && i === exercise.correctIndex && s.optionCorrect,
              ]}
            >
              <RubyLabel text={opt} style={s.optionText} />
            </Pressable>
          );
        })}
      </View>
      {!checked && (
        <SubmitButton
          disabled={selected === null}
          onPress={() => {
            if (selected === null) return;
            // A wrong pick shows its own note first (optionNotes).
            const why = selected !== exercise.correctIndex ? exercise.optionNotes?.[selected]?.trim() : "";
            onSubmit(selected === exercise.correctIndex, why ? `Why not: ${why}` : undefined);
          }}
        />
      )}
    </View>
  );
}

function MultiSelect({
  exercise,
  checked,
  onSubmit,
  lang,
}: SubProps<Extract<Exercise, { type: "multi-select" }>>) {
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const order = useMemo(() => optionOrder(exercise.question, exercise.options), [exercise.question, exercise.options]);
  function toggle(i: number) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }
  return (
    <View>
      <SpeakableText text={exercise.question} lang={lang} style={s.question} />
      <View style={s.options}>
        {order.map((i) => {
          const opt = exercise.options[i];
          const isSelected = selected.has(i);
          const shouldBeSelected = exercise.correctIndexes.includes(i);
          return (
            <Pressable accessibilityLabel={plainJa(opt)} accessibilityRole="checkbox"
              key={i}
              disabled={checked}
              accessibilityLanguage={isTargetText(opt, lang) ? accessibilityLang(lang) : undefined}
              accessibilityState={{ checked: isSelected, disabled: checked }}
              onPress={() => {
                if (isTargetText(opt, lang)) speak(opt, lang);
                toggle(i);
              }}
              style={[
                s.option,
                isSelected && s.optionSelected,
                checked && shouldBeSelected && s.optionCorrect,
                checked && isSelected && !shouldBeSelected && s.optionWrong,
              ]}
            >
              <RubyLabel text={opt} style={s.optionText} />
            </Pressable>
          );
        })}
      </View>
      {!checked && (
        <SubmitButton
          disabled={selected.size === 0}
          onPress={() => {
            const correctSet = new Set(exercise.correctIndexes);
            const isCorrect =
              selected.size === correctSet.size && [...selected].every((i) => correctSet.has(i));
            onSubmit(isCorrect);
          }}
        />
      )}
    </View>
  );
}

// Neither input below lets the OS "help": autoCorrect can silently swap a
// correctly-typed (or near-miss) Spanish word for an English dictionary
// suggestion before gradeFreeText ever sees it (especially likely when the
// device's keyboard has no Spanish dictionary loaded), which would make an
// answer that should pass -- exactly or via the typo/accent tolerance in lib/grading.ts
// -- look wrong for reasons that have nothing to do with the student's
// Spanish. autoCapitalize="none" is belt-and-suspenders (cleanAnswer() already
// lowercases), kept mainly so the student sees exactly what they typed.
function FillBlank({
  exercise,
  checked,
  correct,
  onSubmit,
  lang,
  hidden,
  busy,
}: SubProps<Extract<Exercise, { type: "fill-blank" }>>) {
  const [value, setValue] = useState("");
  const kb = useScriptKeyboard(lang, value, setValue, !checked);
  const [before, after] = useMemo(() => splitOnBlank(exercise.sentence), [exercise.sentence]);

  // The blank hides the answer, so this can't safely auto-play (or offer
  // tap-to-hear on) the sentence until after checking -- only then is the
  // completed sentence something the learner is allowed to have heard.
  useEffect(() => {
    if (checked) speak(`${before}${exercise.answer}${after}`, lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checked]);

  return (
    <View>
      <SpeakableText text={exercise.prompt} lang={lang} style={s.question} />
      {exercise.en && (
        <TapText text={exercise.en} lang={lang} mode="english" boldBrackets style={s.blankEnglish} />
      )}
      <View style={s.blankRow}>
        {hidden ? null : checked ? (
          <RubyLabel
            text={before}
            style={[s.blankText, s.speakableSpan]}
            onPress={() => speak(`${before}${exercise.answer}${after}`, lang)}
          />
        ) : (
          <TapText text={before} lang={lang} mode="target" style={s.blankText} />
        )}
        <TextInput
          value={value}
          onChangeText={kb.onChangeText}
          showSoftInputOnFocus={kb.showSoftInputOnFocus}
          editable={!checked}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="off"
          textContentType="none"
          style={[s.blankInput, checked && (correct ? s.inputCorrect : s.inputWrong)]}
          placeholder="..."
        />
        {hidden ? null : checked ? (
          <RubyLabel
            text={after}
            style={[s.blankText, s.speakableSpan]}
            onPress={() => speak(`${before}${exercise.answer}${after}`, lang)}
          />
        ) : (
          <TapText text={after} lang={lang} mode="target" style={s.blankText} />
        )}
      </View>
      {kb.panel}
      {checked && <AnswerCompare given={value} expected={exercise.answer} correct={correct} lang={lang} />}
      {exercise.hint && !checked && <TapText text={`Hint: ${exercise.hint}`} lang={lang} style={s.hint} />}
      {!checked && (
        <SubmitButton
          disabled={!value.trim() || !!busy}
          label={busy ? "…" : undefined}
          onPress={() => {
            const result = gradeFillBlank(value, exercise, lang);
            onSubmit(result.correct, result.note, value);
          }}
        />
      )}
    </View>
  );
}

function Translate({
  exercise,
  checked,
  correct,
  onSubmit,
  lang,
  hidden,
  busy,
}: SubProps<Extract<Exercise, { type: "translate" }>>) {
  const [value, setValue] = useState("");
  const sourceIsTarget = exercise.direction === "es-en";
  // Answers into the language being learned get its keyboard; answers in
  // English get the phone's own.
  const kb = useScriptKeyboard(sourceIsTarget ? "en" : lang, value, setValue, !checked);
  const sourceIsSpanishTask = !sourceIsTarget && (lang === "es-ES" || lang === "es-US") && isSpanishText(exercise.source);
  // The same kind of task in the other courses ("Make it negative." with a
  // target-language sentence): the source is target text, tap-to-hear.
  const sourceIsTargetTask = !sourceIsTarget && !lang.startsWith("es") && isTargetTask(exercise.prompt, exercise.source, lang);

  // es-en: `source` IS the target-language phrase this drill question is
  // asking about, and it's on screen from the moment the question
  // appears -- so this is the literal "phrase in the target language
  // pronounced when a drill question is given" case. en-es: `source` is
  // English (nothing to pronounce yet), and `answer` is the target-
  // language phrase, but it stays hidden until checked -- speaking it
  // early would just hand over the answer.
  useEffect(() => {
    if (sourceIsTarget) speak(exercise.source, lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (checked && !sourceIsTarget) speak(exercise.answer, lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checked]);

  return (
    <View>
      <SpeakableText text={exercise.prompt} lang={lang} style={s.question} />
      <View style={[s.sourceRow, hidden && s.hiddenRow]}>
        {sourceIsTarget ? (
          <TapText text={exercise.source} lang={lang} mode="target" style={[s.sourceText, s.speakableSpan]} />
        ) : sourceIsTargetTask ? (
          <TapText text={exercise.source} lang={lang} mode="target" style={s.sourceText} />
        ) : sourceIsSpanishTask ? (
          // A correction task ("Corrige: ..."): its Spanish is tap-to-hear,
          // word by word, so any English framing stays plain.
          <TapText text={exercise.source} lang={lang} mode="mixed" style={s.sourceText} />
        ) : (
          <TapText text={exercise.source} lang={lang} mode="english" style={s.sourceText} />
        )}
      </View>
      <TextInput
        value={value}
        onChangeText={kb.onChangeText}
        showSoftInputOnFocus={kb.showSoftInputOnFocus}
        editable={!checked}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="off"
        textContentType="none"
        style={[s.textInput, checked && (correct ? s.inputCorrect : s.inputWrong)]}
        placeholder={
          exercise.direction === "es-en"
            ? "Translate to English…"
            : englishTaughtName(lang)
              ? `Translate to ${englishTaughtName(lang)}…`
              : "Traduce al español…"
        }
      />
      {kb.panel}
      {checked && (
        <AnswerCompare
          given={value}
          expected={exercise.answer}
          correct={correct}
          lang={lang}
          alwaysShowCorrect
          correctLabel={correct ? "Model answer:" : "Correct answer:"}
        />
      )}
      {!checked && (
        <SubmitButton
          disabled={!value.trim() || !!busy}
          label={busy ? "…" : undefined}
          onPress={() => {
            const result = gradeTranslate(value, exercise, lang);
            onSubmit(result.correct, result.note, value);
          }}
        />
      )}
    </View>
  );
}

function WordOrder({
  exercise,
  checked,
  correct,
  onSubmit,
  lang,
}: SubProps<Extract<Exercise, { type: "word-order" }>>) {
  const shuffled = useMemo(
    () => seededShuffle(exercise.words, exercise.prompt),
    [exercise.words, exercise.prompt]
  );
  const [used, setUsed] = useState<number[]>([]); // indexes into `shuffled`, in tap order
  const built = used.map((i) => shuffled[i]);
  const correctSentence = joinTiles(exercise.words, lang);

  // Each scrambled chip is already a real, fully-visible target-language
  // word -- hearing one doesn't give away where it goes, so tap-to-hear
  // is safe pre-check. The full sentence (in the right order) is the
  // actual answer, so that only plays once checked.
  useEffect(() => {
    if (checked) speak(correctSentence, lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checked]);

  return (
    <View>
      <SpeakableText text={exercise.prompt} lang={lang} style={s.question} />
      {/* What the sentence means, so the learner builds a meaning, not a guess. */}
      {exercise.translation ? <Text style={s.orderMeaning}>“{exercise.translation}”</Text> : null}
      <View
        style={[
          s.builtRow,
          built.length > 0 && s.builtRowActive,
          checked && (correct ? s.builtRowCorrect : s.builtRowWrong),
        ]}
      >
        <Text style={s.builtCount}>
          {built.length}/{exercise.words.length}
        </Text>
        {built.length === 0 && <Text style={s.hint}>Tap the words below in order.</Text>}
        {built.map((w, i) => (
          <View key={i} style={s.chipBuilt}>
            <RubyLabel text={w} style={s.chipText} onPress={() => speak(w, lang)} />
          </View>
        ))}
      </View>
      <View style={s.options}>
        {shuffled.map((w, i) => {
          const isUsed = used.includes(i);
          return (
            <Pressable accessibilityLabel={plainJa(w)} accessibilityRole="button"
              key={i}
              disabled={checked || isUsed}
              accessibilityLanguage={accessibilityLang(lang)}
              accessibilityState={{ disabled: checked || isUsed }}
              onPress={() => {
                speak(w, lang);
                setUsed((prev) => [...prev, i]);
              }}
              style={[s.chip, isUsed && s.chipUsed]}
            >
              <RubyLabel text={w} style={s.chipText} />
            </Pressable>
          );
        })}
      </View>
      {built.length > 0 && !checked && (
        <Pressable accessibilityLabel="Clear" accessibilityRole="button" style={s.linkButton} onPress={() => setUsed([])}>
          <Text style={s.linkButtonText}>Clear</Text>
        </Pressable>
      )}
      {checked && (
        <AnswerCompare given={joinTiles(built, lang)} expected={correctSentence} correct={correct} lang={lang} alwaysShowCorrect />
      )}
      {!checked && (
        <SubmitButton
          disabled={built.length !== exercise.words.length}
          onPress={() => onSubmit(isWordOrderCorrect(built, exercise))}
        />
      )}
    </View>
  );
}

function Matching({
  exercise,
  checked,
  onSubmit,
  lang,
}: SubProps<Extract<Exercise, { type: "matching" }>>) {
  const rightShuffled = useMemo(
    () => seededShuffle(exercise.pairs.map((p) => p.right), exercise.instructions),
    [exercise.pairs, exercise.instructions]
  );
  // left index -> index into rightShuffled. Tiles are tracked by position,
  // not label: a right-hand label can repeat (sorting situations into
  // "ser" / "estar"), and disabling every tile with a used label left the
  // other "ser" rows impossible to match.
  const [matches, setMatches] = useState<Record<number, number>>({});
  const [activeLeft, setActiveLeft] = useState<number | null>(null);

  function chooseRight(tile: number) {
    if (activeLeft === null || checked) return;
    setMatches((prev) => ({ ...prev, [activeLeft]: tile }));
    setActiveLeft(null);
  }

  const usedTiles = new Set(Object.values(matches));
  const allMatched = Object.keys(matches).length === exercise.pairs.length;
  const chosenLabel = (i: number) => (matches[i] === undefined ? undefined : rightShuffled[matches[i]]);
  // Rows with the same left-hand item are interchangeable: either of their
  // right-hand items is right for either row, as long as each is used once.
  const rightsFor = (left: string) => exercise.pairs.filter((p) => p.left === left).map((p) => p.right);

  return (
    <View>
      <SpeakableText text={exercise.instructions} lang={lang} style={s.question} />
      <View style={s.matchingCols}>
        <View style={s.matchingCol}>
          {exercise.pairs.map((pair, i) => {
            const chosen = chosenLabel(i);
            const isCorrect = checked && chosen !== undefined && rightsFor(pair.left).includes(chosen);
            const isWrong = checked && chosen !== undefined && !isCorrect;
            return (
              <Pressable accessibilityLabel={`${plainJa(pair.left)}${chosen ? `, matched with ${plainJa(chosen)}` : ""}`} accessibilityRole="button"
                key={i}
                disabled={checked}
                accessibilityLanguage={accessibilityLang(lang)}
                accessibilityState={{ selected: activeLeft === i, disabled: checked }}
                onPress={() => setActiveLeft(i)}
                style={[
                  s.matchPill,
                  activeLeft === i && s.optionSelected,
                  isCorrect && s.optionCorrect,
                  isWrong && s.optionWrong,
                ]}
              >
                <Text
                  style={[s.optionText, s.shrinkText]}
                  onPress={(e) => {
                    // `left` is always target-language vocabulary (see
                    // lib/lessons/*.ts), already fully visible before a
                    // match is made -- hearing it doesn't give away which
                    // right-hand item it pairs with. Kept tappable even
                    // after checking (stopPropagation so it doesn't also
                    // re-trigger the now-disabled parent Pressable).
                    e.stopPropagation();
                    speak(pair.left, lang);
                    // The word fills most of the row, so a tap on it picks
                    // the row as well as saying it.
                    if (!checked) setActiveLeft(i);
                  }}
                >
                  {plainJa(pair.left)}
                  {chosen ? ` → ${plainJa(chosen)}` : ""}
                </Text>
                {(isCorrect || isWrong) && (
                  <View style={[s.matchMark, { backgroundColor: isCorrect ? "#16a34a" : "#dc2626" }]}>
                    <Text style={s.matchMarkText}>{isCorrect ? "✓" : "✗"}</Text>
                  </View>
                )}
                {/* A wrong match shows the right one under the learner's pick. */}
                {isWrong && <Text style={s.matchCorrect}>Correct answer: {plainJa(pair.right)}</Text>}
              </Pressable>
            );
          })}
        </View>
        <View style={s.matchingCol}>
          {rightShuffled.map((right, i) => (
            <Pressable accessibilityLabel={`${plainJa(right)}`} accessibilityRole="button"
              key={i}
              disabled={checked || usedTiles.has(i)}
              accessibilityLanguage={isTargetText(right, lang) ? accessibilityLang(lang) : undefined}
              accessibilityState={{ disabled: checked || usedTiles.has(i) }}
              onPress={() => {
                if (isTargetText(right, lang)) speak(right, lang);
                chooseRight(i);
              }}
              style={[s.matchPill, usedTiles.has(i) && s.chipUsed]}
            >
              <Text style={[s.optionText, s.shrinkText]}>{plainJa(right)}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      {!checked && (
        <SubmitButton
          disabled={!allMatched}
          onPress={() => onSubmit(matchingAllCorrect(exercise.pairs, exercise.pairs.map((_, i) => chosenLabel(i))))}
        />
      )}
    </View>
  );
}

/** Whether every row got a right-hand item that belongs to it. Rows that
 * share a left-hand item may take each other's answers; each answer still
 * counts once (compared as multisets per left-hand item). */
function matchingAllCorrect(pairs: { left: string; right: string }[], chosen: (string | undefined)[]): boolean {
  const groups = new Map<string, { want: string[]; got: string[] }>();
  pairs.forEach((p, i) => {
    const g = groups.get(p.left) ?? { want: [], got: [] };
    g.want.push(p.right);
    g.got.push(chosen[i] ?? "");
    groups.set(p.left, g);
  });
  return [...groups.values()].every(({ want, got }) => want.sort().join("\u0000") === got.sort().join("\u0000"));
}

function SubmitButton({ disabled, onPress, label }: { disabled: boolean; onPress: () => void; label?: string }) {
  return (
    <Pressable accessibilityLabel={`${label ?? "Check"}`} accessibilityRole="button" disabled={disabled} onPress={onPress} style={[s.submit, disabled && s.submitDisabled]}>
      <Text style={s.submitText}>{label ?? "Check"}</Text>
    </Pressable>
  );
}

const EXERCISE_KINDS: Record<string, string> = {
  "multiple-choice": "◉  Choose",
  "multi-select": "☑  Choose all",
  "fill-blank": "▭  Fill the gap",
  translate: "⇄  Translate",
  "word-order": "🧩  Build the sentence",
  matching: "⟷  Match",
  "listen-choose": "🎧  Listen",
  dictation: "🎧  Dictation",
  speak: "🎙  Speak",
  write: "✍  Write",
};

const s = StyleSheet.create({
  orderMeaning: { fontSize: 16, color: "#5b4a47", fontStyle: "italic", marginTop: -4, marginBottom: 12 },
  kindChip: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 8,
    backgroundColor: "#E9A23B1A",
    borderWidth: 1,
    borderColor: "#E9A23B40",
  },
  kindChipText: { fontSize: 11, fontWeight: "700", letterSpacing: 0.5, textTransform: "uppercase", color: "#2A1513A6" },
  container: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#2A151312",
    marginBottom: 12,
    shadowColor: "#2A1513",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  listenRow: { marginBottom: 10, gap: 4 },
  listenLabel: { fontSize: 12, color: "#2A151380", fontWeight: "600" },
  hiddenRow: { display: "none" },
  index: { fontSize: 11, color: "#2A151366", textTransform: "uppercase", marginBottom: 6 },
  question: { fontSize: 16, fontWeight: "600", color: "#2A1513", marginBottom: 10 },
  sourceText: { fontSize: 15, color: "#2A1513", fontStyle: "italic", flexShrink: 1 },
  sourceRow: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 10 },
  answerAudioRow: { flexDirection: "row", marginTop: 8 },
  options: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  option: {
    borderWidth: 1,
    borderColor: "#2A151322",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },
  optionSelected: { borderColor: "#8B0000", backgroundColor: "#8B000014" },
  optionCorrect: { borderColor: "#16a34a", backgroundColor: "#16a34a1a" },
  optionWrong: { borderColor: "#dc2626", backgroundColor: "#dc26261a" },
  optionText: { fontSize: 15, color: "#2A1513" },
  // Text inside a flexDirection: "row" parent doesn't shrink by default in
  // React Native, so long answers would run past the row's edge.
  shrinkText: { flexShrink: 1 },
  speakableSpan: { textDecorationLine: "underline", color: "#8B0000" },
  blankRow: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 4 },
  blankText: { fontSize: 16, color: "#2A1513" },
  blankInput: {
    borderWidth: 1,
    borderColor: "#2A151330",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 90,
    fontSize: 16,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#2A151330",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginTop: 4,
  },
  inputCorrect: { borderColor: "#16a34a", backgroundColor: "#16a34a1a" },
  inputWrong: { borderColor: "#dc2626", backgroundColor: "#dc26261a" },
  matchCorrect: { fontSize: 12, color: "#15803d", fontWeight: "600", marginTop: 4 },
  hint: { fontSize: 13, color: "#2A151366", marginTop: 6, fontStyle: "italic" },
  blankEnglish: { fontSize: 16, color: "#2A1513cc", marginBottom: 10, lineHeight: 22 },
  // The answer tray: a dashed box that firms up as words go in, with a
  // word count in the corner (as on the website).
  builtRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 6,
    minHeight: 54,
    marginBottom: 12,
    padding: 8,
    paddingRight: 44,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#2A151330",
    backgroundColor: "#FDF7EE",
  },
  builtRowActive: { borderColor: "#E9A23B" },
  builtRowCorrect: { borderStyle: "solid", borderColor: "#16a34a80", backgroundColor: "#16a34a12" },
  builtRowWrong: { borderStyle: "solid", borderColor: "#dc262666", backgroundColor: "#dc262612" },
  builtCount: { position: "absolute", top: 8, right: 10, fontSize: 11, fontWeight: "700", color: "#2A151380" },
  matchMark: { width: 20, height: 20, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  matchMarkText: { color: "#fff", fontSize: 11, fontWeight: "800" },
  // Word tiles: white with a thicker bottom edge, like a key you can press.
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderBottomWidth: 3,
    borderColor: "#2A151326",
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
  },
  chipBuilt: {
    borderWidth: 1,
    borderBottomWidth: 3,
    borderColor: "#E9A23B",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  chipUsed: { opacity: 0.3 },
  chipText: { fontSize: 15, color: "#2A1513" },
  linkButton: { marginTop: 8 },
  linkButtonText: { color: "#2A151366", fontSize: 13, textDecorationLine: "underline" },
  matchingCols: { flexDirection: "row", gap: 10 },
  matchingCol: { flex: 1, gap: 8 },
  matchPill: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
    borderWidth: 1,
    borderBottomWidth: 2,
    borderColor: "#2A151322",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  submit: {
    backgroundColor: "#8B0000",
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 12,
  },
  submitDisabled: { opacity: 0.4 },
  submitText: { color: "#fff", fontWeight: "600" },
});
