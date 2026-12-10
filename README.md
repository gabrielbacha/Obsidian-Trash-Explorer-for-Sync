# Trash Explorer for Sync

Search, filter, preview and restore the files that you deleted in a vault that
uses Obsidian Sync.

<div align="center">
  <h3>Made by <a href="https://www.gabrielbacha.com/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=trash_explorer_for_sync_readme_header">Gabriel Bacha</a> at <a href="https://mindfulapps.xyz/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=trash_explorer_for_sync_readme_header">Mindful Apps</a></h3>
  <p>
    <a href="https://mindfulapps.xyz/trash-explorer-for-sync/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=trash_explorer_for_sync_readme_header"><strong>Plugin page</strong></a>
    &nbsp;·&nbsp;
    <a href="https://community.obsidian.md/plugins/trash-explorer-for-sync"><strong>Obsidian Community</strong></a>
    &nbsp;·&nbsp;
    <a href="https://basestudio.dev/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=trash_explorer_for_sync_readme_header"><strong>BaseStudio</strong></a>
    &nbsp;·&nbsp;
    <a href="https://mindfulapps.xyz/obsidian/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=trash_explorer_for_sync_readme_header"><strong>More Obsidian plugins</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/gabrielbacha/Obsidian-Trash-Explorer-for-Sync/issues/new?template=feature_request.yml"><strong>Request a feature</strong></a>
  </p>
</div>

Obsidian Sync keeps deleted files on its server, but the core **Deleted files**
dialog is one long list with no search, no filters and no folders. In a vault
with thousands of deleted files it is almost impossible to find one note.
Trash Explorer for Sync shows the same files in a full workspace tab that you
can search and sort.

<p align="center">
  <img src="assets/screenshot-desktop.png" alt="Trash Explorer for Sync: deleted files list with search, filters, Content column and a Markdown preview. File names are blurred." width="900">
</p>

<p align="center">
  <img src="assets/screenshot-mobile-list.png" alt="Narrow layout: the deleted files list" width="300">
  &nbsp;
  <img src="assets/screenshot-mobile-preview.png" alt="Narrow layout: the preview of a deleted note with restore buttons" width="300">
</p>

File names and contents in the screenshots are blurred.

## Highlights

- Instant search in the name and folder, the name only, or the folder only.
  Each word you type must appear, in any order.
- A **Content** column shows, for the rows on screen, whether Sync still has
  the file's content: **Preview** (you can preview and restore it), **No
  preview** (you can restore it, but this file type has no preview), or **No
  content** (Sync has only the deletion record, so nobody can restore it).
- Filters: original folder (with subfolders), file type, deleted date (last
  24 hours to last year, or a custom range), device, and "hide files that
  exist again".
- Two layouts: a sortable list (name, folder, deleted date, device) or a
  folder tree that groups deleted files under their original folders.
- Preview of the last version before deletion: rendered Markdown, images, PDF,
  audio, video or plain text. Earlier versions are one click away.
- Restore to the original path, restore to another folder, or select many
  files and restore them together.
- When a restore does not fully succeed, a dialog lists each file and the
  reason in plain words.
- Restore never replaces a file. When a file with the same name exists, you
  choose: restore with a name that ends in `(restored)`, or skip.
- Opens the core Sync version history for a file when you need more.
- Fast with large lists: only the visible rows are drawn.
- Works on desktop and mobile.

## How to use

1. Turn on Obsidian Sync for the vault.
2. Select the **archive** ribbon icon, or run the command
   **Trash Explorer for Sync: Open Sync trash to find and restore deleted
   files** (type "sync trash", "deleted" or "restore" in the command palette).
   You can give it a hotkey in Settings → Hotkeys.
3. Type in the search box or use the filters. Select a row to preview it.
4. Select **Restore**, or **Restore to…** to choose a folder.
5. To restore many files, use the checkboxes (Shift-click selects a range),
   then select **Restore N files** at the bottom.

Keyboard: arrow keys move through the list, Space selects the current file,
Escape closes the preview.

Sync does not save content for every deleted file. A file that was deleted
before it synced, a file type that Sync was set not to sync, or a file whose
versions expired has only a deletion record. The Content column and the
preview show this before you try to restore. Sync answers one request at a
time, so the column checks only the rows on screen.

When you restore the newest version to its original path, the plugin asks the
Sync server to restore it, in the same way as the core dialog. Sync then
downloads the file. In all other cases (another folder, an older version, or a
new name) the plugin downloads that version and creates the file in the vault,
and Sync uploads it as a new file.

## Settings

- **Default date filter** and **Default layout**: how the explorer starts.
- **Hide files that exist again**: hides deleted paths that have a file in the
  vault now, for example after a restore. On by default.
- **Show configuration folder files**: includes deleted files from the
  configuration folder, such as old plugin files. Off by default.

## Important: internal Sync API

Obsidian has no public API for Sync. This plugin uses the same internal calls
as the core **Deleted files** and **Version history** dialogs (checked on
Obsidian 1.15.1). All of these calls are in one file,
[`src/sync-api.ts`](src/sync-api.ts), and each one is checked when it runs.
If a future Obsidian version changes them, the explorer shows a clear message
and does nothing else. It never changes Sync settings.

## Privacy

- The plugin makes no network requests of its own and has no telemetry.
- It reads deleted-file data only through the Sync connection that Obsidian
  already has. Previews stay in memory and are not written to disk.
- Restored files are written into your vault, and Sync then syncs them as
  usual.

Privacy policy: <https://mindfulapps.xyz/trash-explorer-for-sync/privacy/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=trash_explorer_for_sync_readme_privacy>

## Requirements

- Obsidian 1.8.0 or newer, with an active Obsidian Sync subscription and the
  core Sync plugin turned on and connected to a remote vault.
- Desktop and mobile.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Support

Report bugs and ideas in
[GitHub issues](https://github.com/gabrielbacha/Obsidian-Trash-Explorer-for-Sync/issues)
or email support@mindfulapps.xyz.

## License

[MIT](LICENSE)

## More Obsidian tools by Gabriel Bacha

- **[Better Search](https://mindfulapps.xyz/better-search/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=trash_explorer_for_sync_readme_crosslink)** — VS Code-style typo-tolerant fuzzy search with grouped matches and live preview.
- **[Bases Visuals](https://mindfulapps.xyz/bases-visuals/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=trash_explorer_for_sync_readme_crosslink)** — Notion-style pill colors, conditional formatting, and reusable layouts for Obsidian Bases.
- **[Folder Toolkit](https://mindfulapps.xyz/folder-toolkit/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=trash_explorer_for_sync_readme_crosslink)** — Folder and note colors, cascading subtree borders, hiding, and temporary Focus Mode.
- **[Prose Toolkit](https://mindfulapps.xyz/prose-toolkit/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=trash_explorer_for_sync_readme_crosslink)** — Sentence-level navigation, formatting, and Markdown highlight extraction.
- **[Section Variants](https://mindfulapps.xyz/section-variants/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=trash_explorer_for_sync_readme_crosslink)** — Switch and compare parallel versions of Markdown sections inside one note.
- **[Run in Background](https://mindfulapps.xyz/run-in-background/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=trash_explorer_for_sync_readme_crosslink)** — Keep desktop Obsidian vaults in the background or system tray so Sync continues.
- **[Lucy Theme](https://mindfulapps.xyz/lucy/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=trash_explorer_for_sync_readme_crosslink)** — Clean, Notion-inspired writing theme for Obsidian, Typora, and Zed.
- **[BaseStudio](https://basestudio.dev/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=trash_explorer_for_sync_readme_crosslink)** — Local database app (tables, boards, calendars, timelines, CLI & MCP) built on Obsidian Bases and plain Markdown.

> **Settings links disclosure:** This plugin's Settings tab includes static links to Gabriel Bacha's other Obsidian tools, BaseStudio, and GitHub. No network requests, remote ads, or telemetry are used.

---

<div align="center">
  <h3>Made by <a href="https://www.gabrielbacha.com/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=trash_explorer_for_sync_readme_footer">Gabriel Bacha</a> at <a href="https://mindfulapps.xyz/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=trash_explorer_for_sync_readme_footer">Mindful Apps</a></h3>
  <p>
    <a href="https://mindfulapps.xyz/trash-explorer-for-sync/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=trash_explorer_for_sync_readme_footer"><strong>Plugin page</strong></a>
    &nbsp;·&nbsp;
    <a href="https://community.obsidian.md/plugins/trash-explorer-for-sync"><strong>Obsidian Community</strong></a>
    &nbsp;·&nbsp;
    <a href="https://basestudio.dev/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=trash_explorer_for_sync_readme_footer"><strong>BaseStudio</strong></a>
    &nbsp;·&nbsp;
    <a href="https://mindfulapps.xyz/obsidian/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=trash_explorer_for_sync_readme_footer"><strong>More Obsidian plugins</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/gabrielbacha/Obsidian-Trash-Explorer-for-Sync/issues/new?template=feature_request.yml"><strong>Request a feature</strong></a>
  </p>
</div>
