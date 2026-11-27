import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Use a fresh package ID so this install is not blocked by an older APK
  // signed with a different temporary debug key.
  appId: 'com.tasnim.studyapp.redmi6a',
  appName: 'Study App',
  webDir: 'www'
};

export default config;
