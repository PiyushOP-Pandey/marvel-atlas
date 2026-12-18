# Marvel Multiverse Atlas V4

This unofficial fan project is a static watch guide. It includes the 175-title V3 catalogue snapshot, local profiles, episode tracking, watch calendars, an English and Hinglish orientation guide, a map with orbit mode, and artwork credits.

## Updating the existing GitHub Pages project

1. In the old Atlas, select **Settings & backup → Export JSON** and keep the backup on your device.
2. Extract the release ZIP. On the repository Code tab open **Add file → Upload files**. Drag all extracted contents together, including the assets folder, into the repository root on main. The home page must remain at the top level. Leave your existing GitHub Pages settings and workflow in place.
3. Review the changes and commit. After deployment, open the usual address on the same device and in the same browser. V3 progress should appear in Viewer 1. If necessary, import the JSON backup in Settings.
4. Check the homepage, one poster, the guide language switch and the map. You can revert the upload commit if you need the earlier release.

The public site uses relative URLs. No dependency installation, build, external database, password or API key is needed. For local development, serve this directory with a static server such as python -m http.server 8080.

## Features

- **More → Beginner guide** includes 8 definitions and 6 titles with optional recaps. Change the guide language independently of the English interface. Spoiler guard covers story notes and recaps. Posters, character profiles, trailers and sources can still contain clues.
- **Multiverse → 3D orbit** lets you rotate the index with the slider or a horizontal drag on the background. Switch back to the flat map for direct navigation.
- **Characters → Compare characters** lists shared films and shows from each person's watch path.
- **My progress → Watch calendar** exports all-day events. Import them into a preferred calendar. This is a snapshot and importing twice can duplicate entries. Episode runtimes are estimates.
- **My list → Create link** encodes saved title IDs in a URL. Only people with access to the site can open the collection.
- **Profile → Switch profile** supports eight independent local viewers. These are not password-protected accounts. Anyone using the browser can switch profiles. Export the backup for each viewer separately and keep backups out of the repository.
- **Settings & backup → Save offline** downloads the local files for offline browsing over HTTPS in compatible browsers. Open the site online after each update and save the new edition. Clearing site data removes local progress and offline files. External links and trailers require a connection.

## Source layout

The HTML loads local scripts and styles directly. The assets directory includes standalone artwork and deferred packs used by art.js. Keep the directory intact. The service worker uses a relative file list and a cache revision. When adding or renaming files, update the inventory and revision in sw.js. Change the social preview image URL in the HTML if you move to another host.

The Art & credits view lists image sources, fonts and reading links. Character and film artwork belongs to the respective studios. Public redistribution permissions are unverified.
