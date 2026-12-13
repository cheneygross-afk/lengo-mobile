import { levelName, withLevelNames } from "@/lib/levelNames";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { View, ActivityIndicator, AppState, StyleSheet } from "react-native";
import { stopAllAudio } from "@/lib/speech";
import { planCovers, useAuth } from "@/lib/auth/AuthContext";
import type { AppStackParamList, AuthStackParamList } from "@/navigation/types";
import LoginScreen from "@/screens/LoginScreen";
import WelcomeScreen from "@/screens/WelcomeScreen";
import SignupScreen from "@/screens/SignupScreen";
import HomeScreen from "@/screens/HomeScreen";
import LessonListScreen from "@/screens/LessonListScreen";
import SpanishLevelsScreen from "@/screens/SpanishLevelsScreen";
import NewCourseScreen from "@/screens/NewCourseScreen";
import FrenchLevelsScreen from "@/screens/FrenchLevelsScreen";
import GermanLevelsScreen from "@/screens/GermanLevelsScreen";
import JapaneseLevelsScreen from "@/screens/JapaneseLevelsScreen";
import CourseLevelsScreen from "@/screens/CourseLevelsScreen";
import ChineseLevelsScreen from "@/screens/ChineseLevelsScreen";
import ChineseReviewScreen from "@/screens/ChineseReviewScreen";
import ChinesePlacementScreen from "@/screens/ChinesePlacementScreen";
import SettingsScreen from "@/screens/SettingsScreen";
import NotesScreen from "@/screens/NotesScreen";
import MyWritingsScreen from "@/screens/MyWritingsScreen";
import FeedbackSurveyScreen from "@/screens/FeedbackSurveyScreen";
import OnboardingScreen from "@/screens/OnboardingScreen";
import LessonRunnerScreen from "@/screens/LessonRunnerScreen";
import ReviewListScreen from "@/screens/ReviewListScreen";
import TodayReviewScreen from "@/screens/TodayReviewScreen";
import PhraseScreen from "@/screens/PhraseScreen";
import TalkScreen from "@/screens/TalkScreen";
import TopicsScreen from "@/screens/TopicsScreen";
import TopicScreen from "@/screens/TopicScreen";
import ReviewDrillScreen from "@/screens/ReviewDrillScreen";
import UnitTestScreen from "@/screens/UnitTestScreen";
import FlashcardsScreen from "@/screens/FlashcardsScreen";
import FrequencyDecksScreen from "@/screens/FrequencyDecksScreen";
import ExamsScreen from "@/screens/ExamsScreen";
import ExamScreen from "@/screens/ExamScreen";
import ExamPaperScreen from "@/screens/ExamPaperScreen";
import ReadingLevelsScreen from "@/screens/ReadingLevelsScreen";
import ReadingsListScreen from "@/screens/ReadingsListScreen";
import NewsListScreen from "@/screens/NewsListScreen";
import NewsReaderScreen from "@/screens/NewsReaderScreen";
import StoryReaderScreen from "@/screens/StoryReaderScreen";
import GrammarListScreen from "@/screens/GrammarListScreen";
import GrammarGuideScreen from "@/screens/GrammarGuideScreen";
import PlacementTestScreen from "@/screens/PlacementTestScreen";
import ConjugationScreen from "@/screens/ConjugationScreen";
import GlossaryScreen from "@/screens/GlossaryScreen";
import FrenchPlacementTestScreen from "@/screens/FrenchPlacementTestScreen";
import FrenchConjugationScreen from "@/screens/FrenchConjugationScreen";
import FrenchGlossaryScreen from "@/screens/FrenchGlossaryScreen";
import GermanPlacementTestScreen from "@/screens/GermanPlacementTestScreen";
import GermanConjugationScreen from "@/screens/GermanConjugationScreen";
import GermanGlossaryScreen from "@/screens/GermanGlossaryScreen";
import PortugueseLevelsScreen from "@/screens/PortugueseLevelsScreen";
import PortuguesePlacementTestScreen from "@/screens/PortuguesePlacementTestScreen";
import PortugueseConjugationScreen from "@/screens/PortugueseConjugationScreen";
import PortugueseGlossaryScreen from "@/screens/PortugueseGlossaryScreen";
import KoreanLevelsScreen from "@/screens/KoreanLevelsScreen";
import ItalianLevelsScreen from "@/screens/ItalianLevelsScreen";
import ItalianPlacementTestScreen from "@/screens/ItalianPlacementTestScreen";
import ItalianConjugationScreen from "@/screens/ItalianConjugationScreen";
import ItalianGlossaryScreen from "@/screens/ItalianGlossaryScreen";
import ItalianArticlesScreen from "@/screens/ItalianArticlesScreen";
import ItalianPronunciationScreen from "@/screens/ItalianPronunciationScreen";
import KoreanPlacementTestScreen from "@/screens/KoreanPlacementTestScreen";
import KoreanConjugationScreen from "@/screens/KoreanConjugationScreen";
import KoreanGlossaryScreen from "@/screens/KoreanGlossaryScreen";
import { KoreanRootsScreen, KoreanRootsLevelScreen } from "@/screens/KoreanRootsScreen";
import WritingScreen from "@/screens/WritingScreen";
import StudyToolsScreen from "@/screens/StudyToolsScreen";
import { withPlan } from "@/components/withPlan";
import PlanLock from "@/components/PlanLock";
import { courseOfLevelPath } from "@/lib/courses";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { getReadingLevel } from "@/lib/stories/registry";

// Study tools that come with a plan (withPlan.tsx): the conjugators and
// glossaries. Everything in the app already needs an account.
const ConjugationPaid = withPlan(ConjugationScreen, "es");
const GlossaryPaid = withPlan(GlossaryScreen, "es");
const FrenchConjugationPaid = withPlan(FrenchConjugationScreen, "fr");
const FrenchGlossaryPaid = withPlan(FrenchGlossaryScreen, "fr");
const GermanConjugationPaid = withPlan(GermanConjugationScreen, "de");
const GermanGlossaryPaid = withPlan(GermanGlossaryScreen, "de");
const PortugueseConjugationPaid = withPlan(PortugueseConjugationScreen, "pt");
const PortugueseGlossaryPaid = withPlan(PortugueseGlossaryScreen, "pt");
const KoreanConjugationPaid = withPlan(KoreanConjugationScreen, "ko");
const KoreanGlossaryPaid = withPlan(KoreanGlossaryScreen, "ko");
const ItalianConjugationPaid = withPlan(ItalianConjugationScreen, "it");
const ItalianGlossaryPaid = withPlan(ItalianGlossaryScreen, "it");

// Testing out of a unit is part of the plan for that unit's course.
function UnitTestPaid(props: NativeStackScreenProps<AppStackParamList, "UnitTest">) {
  const { lessonsCourses, levelCapped } = useAuth();
  const course = courseOfLevelPath(props.route.params.levelPath);
  if (!planCovers(lessonsCourses, course) || levelCapped(props.route.params.levelPath)) return <PlanLock course={course} />;
  return <UnitTestScreen {...props} />;
}

const AuthStack = createNativeStackNavigator<AuthStackParamList>();

// The lesson player before sign-in: any move to another screen (next
// lesson, notes, a story) goes to sign-up instead, since those need an
// account to save to.
function TryLessonScreen({ navigation, route }: NativeStackScreenProps<AuthStackParamList, "TryLesson">) {
  const nav = {
    ...navigation,
    navigate: (name: string) => navigation.navigate(name === "Login" ? "Login" : "Signup"),
    replace: () => navigation.navigate("Signup"),
    push: () => navigation.navigate("Signup"),
  };
  return (
    <LessonRunnerScreen
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      navigation={nav as any}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      route={{ ...route, name: "LessonRunner", params: { slug: route.params.slug, levelPath: route.params.levelPath, newStep: route.params.newStep } } as any}
    />
  );
}
const AppStack = createNativeStackNavigator<AppStackParamList>();

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Welcome">
      <AuthStack.Screen name="Welcome" component={WelcomeScreen} />
      <AuthStack.Screen name="Login" component={LoginScreen} options={{ headerShown: true, title: "", headerBackTitle: "Back", headerTransparent: true, headerTintColor: "#8B0000" }} />
      <AuthStack.Screen name="Signup" component={SignupScreen} />
      <AuthStack.Screen name="TryLesson" component={TryLessonScreen} options={{ headerShown: true, title: "", headerBackTitle: "Back" }} />
    </AuthStack.Navigator>
  );
}

function AppNavigator() {
  // The translate bar lives only on Home (screen 3) now -- see
  // HomeScreen.tsx -- not globally across the app.
  return (
    <AppStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#FAF7F2" },
        headerTintColor: "#8B0000",
        headerTitleStyle: { fontFamily: "Fraunces_600SemiBold", fontSize: 19, color: "#2A1513" },
        headerShadowVisible: false,
      }}
    >
      <AppStack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <AppStack.Screen name="SpanishLevels" component={SpanishLevelsScreen} options={{ title: "Spanish" }} />
      <AppStack.Screen name="NewCourse" component={NewCourseScreen} options={{ title: "Spanish course" }} />
      <AppStack.Screen name="FrenchLevels" component={FrenchLevelsScreen} options={{ title: "French" }} />
      <AppStack.Screen name="GermanLevels" component={GermanLevelsScreen} options={{ title: "German" }} />
      <AppStack.Screen name="PortugueseLevels" component={PortugueseLevelsScreen} options={{ title: "Portuguese" }} />
      <AppStack.Screen name="KoreanLevels" component={KoreanLevelsScreen} options={{ title: "Korean" }} />
      <AppStack.Screen name="ItalianLevels" component={ItalianLevelsScreen} options={{ title: "Italian" }} />
      <AppStack.Screen name="LessonList" component={LessonListScreen} options={{ title: "Lessons" }} />
      <AppStack.Screen name="CourseLevels" component={CourseLevelsScreen} options={{ title: "" }} />
      <AppStack.Screen name="JapaneseLevels" component={JapaneseLevelsScreen} options={{ title: "Japanese" }} />
      <AppStack.Screen name="ChineseLevels" component={ChineseLevelsScreen} options={{ title: "Chinese" }} />
      <AppStack.Screen name="ChineseReview" component={ChineseReviewScreen} options={{ title: "Today's review" }} />
      <AppStack.Screen name="ChinesePlacement" component={ChinesePlacementScreen} options={{ title: "Placement test" }} />
      <AppStack.Screen name="Settings" component={SettingsScreen} options={{ title: "Settings" }} />
      <AppStack.Screen name="Notes" component={NotesScreen} options={{ title: "My notes" }} />
      <AppStack.Screen name="MyWritings" component={MyWritingsScreen} options={{ title: "My writings" }} />
      <AppStack.Screen name="FeedbackSurvey" component={FeedbackSurveyScreen} options={{ title: "Feedback survey" }} />
      <AppStack.Screen name="Onboarding" component={OnboardingScreen} options={{ title: "Welcome" }} />
      <AppStack.Screen
        name="LessonRunner"
        component={LessonRunnerScreen}
        options={{ title: "" }}
      />
      <AppStack.Screen name="Review" component={ReviewListScreen} options={{ title: "Review" }} />
      <AppStack.Screen name="ReviewDrill" component={ReviewDrillScreen} options={{ title: "Review" }} />
      <AppStack.Screen name="TodayReview" component={TodayReviewScreen} options={{ title: "Today's review" }} />
      <AppStack.Screen name="Phrase" component={PhraseScreen} options={{ title: "Phrase of the day" }} />
      <AppStack.Screen name="Talk" component={TalkScreen} options={{ title: "Talk with Luz" }} />
      <AppStack.Screen name="Topics" component={TopicsScreen} options={{ title: "Learn by topic" }} />
      <AppStack.Screen name="Topic" component={TopicScreen} options={{ title: "" }} />
      <AppStack.Screen name="UnitTest" component={UnitTestPaid} options={{ title: "Test out" }} />
      <AppStack.Screen name="Flashcards" component={FlashcardsScreen} options={{ title: "Flashcards" }} />
      <AppStack.Screen name="FrequencyDecks" component={FrequencyDecksScreen} options={{ title: "Frequency decks" }} />
      <AppStack.Screen name="Exams" component={ExamsScreen} options={{ title: "Exam practice" }} />
      <AppStack.Screen
        name="Exam"
        component={ExamScreen}
        options={({ route }) => ({
          title:
            route.params.course === "fr"
              ? "DELF & DALF practice"
              : route.params.course === "de"
                ? "Goethe-Zertifikat practice"
                : route.params.course === "pt"
                  ? "Celpe-Bras practice"
                  : route.params.course === "ko"
                    ? "TOPIK practice"
                    : route.params.course === "it"
                      ? "CILS practice"
                      : "DELE practice",
        })}
      />
      <AppStack.Screen name="ExamPaper" component={ExamPaperScreen} options={{ title: "" }} />
      <AppStack.Screen name="ReadingLevels" component={ReadingLevelsScreen} options={{ title: "Readings" }} />
      <AppStack.Screen name="NewsList" component={NewsListScreen} options={{ title: "News" }} />
      <AppStack.Screen name="NewsReader" component={NewsReaderScreen} options={{ title: "News" }} />
      <AppStack.Screen
        name="ReadingsList"
        component={ReadingsListScreen}
        options={({ route }) => ({
          title: route.params?.frenchLevel
            ? `${levelName(route.params.frenchLevel, "fr")} stories`
            : route.params?.germanLevel
              ? `${levelName(route.params.germanLevel, "de")} stories`
              : route.params?.portugueseLevel
                ? `${levelName(route.params.portugueseLevel, "pt")} stories`
                : route.params?.italianLevel
                  ? "Italian stories"
                  : `${getReadingLevel(route.params?.levelPath ?? "a1").name} readings`,
        })}
      />
      <AppStack.Screen name="StoryReader" component={StoryReaderScreen} options={{ title: "" }} />
      <AppStack.Screen name="Writing" component={WritingScreen} options={{ title: "Writing" }} />
      <AppStack.Screen name="StudyTools" component={StudyToolsScreen} options={{ title: "Study tools" }} />
      <AppStack.Screen name="Grammar" component={GrammarListScreen} options={{ title: "Grammar" }} />
      <AppStack.Screen name="GrammarGuide" component={GrammarGuideScreen} options={{ title: "" }} />
      <AppStack.Screen name="Placement" component={PlacementTestScreen} options={{ title: "Placement test" }} />
      <AppStack.Screen name="Conjugation" component={ConjugationPaid} options={{ title: "Verb conjugation" }} />
      <AppStack.Screen name="Glossary" component={GlossaryPaid} options={{ title: "Glossary" }} />
      <AppStack.Screen name="FrenchPlacement" component={FrenchPlacementTestScreen} options={{ title: "French placement test" }} />
      <AppStack.Screen name="FrenchConjugation" component={FrenchConjugationPaid} options={{ title: "French verb conjugation" }} />
      <AppStack.Screen name="FrenchGlossary" component={FrenchGlossaryPaid} options={{ title: "French glossary" }} />
      <AppStack.Screen name="GermanPlacement" component={GermanPlacementTestScreen} options={{ title: "German placement test" }} />
      <AppStack.Screen name="GermanConjugation" component={GermanConjugationPaid} options={{ title: "German verb conjugation" }} />
      <AppStack.Screen name="GermanGlossary" component={GermanGlossaryPaid} options={{ title: "German glossary" }} />
      <AppStack.Screen name="PortuguesePlacement" component={PortuguesePlacementTestScreen} options={{ title: "Portuguese placement test" }} />
      <AppStack.Screen name="PortugueseConjugation" component={PortugueseConjugationPaid} options={{ title: "Portuguese verb conjugation" }} />
      <AppStack.Screen name="PortugueseGlossary" component={PortugueseGlossaryPaid} options={{ title: "Portuguese glossary" }} />
      <AppStack.Screen name="KoreanPlacement" component={KoreanPlacementTestScreen} options={{ title: "Korean placement test" }} />
      <AppStack.Screen name="KoreanConjugation" component={KoreanConjugationPaid} options={{ title: "Korean verb conjugation" }} />
      <AppStack.Screen
        name="KoreanGlossary"
        component={KoreanGlossaryPaid}
        options={({ route }) => ({ title: route.params?.level ? "Korean vocabulary" : "Korean glossary" })}
      />
      <AppStack.Screen name="KoreanRoots" component={KoreanRootsScreen} options={{ title: "Word Roots" }} />
      <AppStack.Screen name="KoreanRootsLevel" component={KoreanRootsLevelScreen} options={{ title: "Word Roots" }} />
      <AppStack.Screen name="ItalianPlacement" component={ItalianPlacementTestScreen} options={{ title: "Italian placement test" }} />
      <AppStack.Screen name="ItalianConjugation" component={ItalianConjugationPaid} options={{ title: "Italian verb conjugation" }} />
      <AppStack.Screen name="ItalianArticles" component={ItalianArticlesScreen} options={{ title: "Articles & Prepositions" }} />
      <AppStack.Screen name="ItalianPronunciation" component={ItalianPronunciationScreen} options={{ title: "Pronunciation & Spelling" }} />
      <AppStack.Screen
        name="ItalianGlossary"
        component={ItalianGlossaryPaid}
        options={({ route }) => ({ title: route.params?.level ? "Italian vocabulary" : "Italian glossary" })}
      />
    </AppStack.Navigator>
  );
}

export default function RootNavigator() {
  // No animated intro: the native splash (app.json -- white "D" on the
  // brand red, matching the app icon) covers the cold launch instead.
  const { session, loading } = useAuth();

  // Nothing from one screen may be heard on the next, or once the app is
  // put away.
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state !== "active") stopAllAudio();
    });
    return () => sub.remove();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#FAF7F2" }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    // On an iPad (or any wide screen) the app keeps a phone-like column in
    // the middle instead of stretching cards and lessons edge to edge; on a
    // phone the column is simply the whole screen.
    <View style={frame.outer}>
      <View style={frame.column}>
        <NavigationContainer
          // A new screen stops every sound (a screen that plays a question as
          // it opens has just started its own, which is left playing).
          onStateChange={() => stopAllAudio(300)}
        >
          {session ? <AppNavigator /> : <AuthNavigator />}
        </NavigationContainer>
      </View>
    </View>
  );
}

const frame = StyleSheet.create({
  outer: { flex: 1, backgroundColor: "#F1EBE1", alignItems: "center" },
  column: { flex: 1, width: "100%", maxWidth: 720, backgroundColor: "#FAF7F2" },
});
