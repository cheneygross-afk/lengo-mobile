// Study reminders (src/lib/studyReminder.ts) are local notifications only:
// nothing is pushed from a server. expo-notifications still adds the iOS
// Push Notifications entitlement (aps-environment), which the app's Apple
// provisioning profile doesn't have, so the iOS build fails. This takes it
// out again. Listed before "expo-notifications" in app.json because mods
// run in reverse order, so this one runs after it.
const { withEntitlementsPlist } = require("expo/config-plugins");

module.exports = function withoutPushEntitlement(config) {
  return withEntitlementsPlist(config, (cfg) => {
    delete cfg.modResults["aps-environment"];
    return cfg;
  });
};
