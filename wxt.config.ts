import { defineConfig } from 'wxt';

// WXT config — builds a Firefox WebExtension (Manifest V2) loadable in Zen Browser.
// https://wxt.dev/api/config.html
export default defineConfig({
  srcDir: '.',
  // Build into a visible dir (not the default hidden .output) so it's easy to
  // find when loading the temporary add-on in about:debugging.
  outDir: 'dist',
  manifest: {
    name: 'Buff Tracker for D&D Beyond',
    description:
      'Track buff spells on your D&D Beyond character sheet and see AC/speed update in place.',
    // Firefox requires an explicit add-on id for storage to persist.
    browser_specific_settings: {
      gecko: {
        id: 'buff-tracker-for-ddb@local',
        strict_min_version: '128.0',
      },
    },
    permissions: ['storage'],
    host_permissions: ['https://www.dndbeyond.com/*'],
  },
});
