export const WEBSITE_URL =
  "https://mindfulapps.xyz/trash-explorer-for-sync/?utm_source=obsidian_app&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=trash_explorer_for_sync_settings";
export const FEATURE_REQUEST_URL =
  "https://github.com/gabrielbacha/Obsidian-Trash-Explorer-for-Sync/issues/new?template=feature_request.yml";
export const BUG_REPORT_URL =
  "https://github.com/gabrielbacha/Obsidian-Trash-Explorer-for-Sync/issues/new?template=bug_report.yml";
export const MORE_PLUGINS_URL =
  "https://mindfulapps.xyz/obsidian/?utm_source=obsidian_app&utm_medium=referral&utm_campaign=obsidian_assets";
export const GITHUB_REPO_URL = "https://github.com/gabrielbacha/Obsidian-Trash-Explorer-for-Sync";

export const ABOUT_AND_FEEDBACK = {
  heading: "About and feedback",
  name: "Trash Explorer for Sync by Mindful Apps",
  description: "Explore more tools at mindfulapps.xyz.",
  websiteLabel: "Visit website",
  morePluginsLabel: "More plugins",
  featureRequestLabel: "Request a feature",
  bugReportLabel: "Report a bug",
  starLabel: "Star on GitHub",
} as const;

export interface CompanionToolLink {
  readonly name: string;
  readonly description: string;
  readonly label: string;
  readonly url: string;
}

export const COMPANION_TOOLS: readonly CompanionToolLink[] = [
  {
    name: "Run in Background",
    description: "Keep desktop vaults in the background or system tray so Sync continues.",
    label: "Open in Obsidian",
    url: "obsidian://show-plugin?id=run-in-background",
  },
  {
    name: "Better Search",
    description: "Fast typo-tolerant fuzzy search for notes, file names, and content with live preview.",
    label: "Open in Obsidian",
    url: "obsidian://show-plugin?id=better-search",
  },
];
