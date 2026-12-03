// Screenshots for the Obsidian Community listing, in an isolated, hidden Obsidian with a made-up vault.
//   OBSIDIAN_EXECUTABLE=/Applications/Obsidian.app/Contents/MacOS/Obsidian node tests/listing-screenshots.mjs <out-dir>
// Writes desktop-1..3.png (1200 × 800) and mobile-1..2.png (900 × 1600, Obsidian's own mobile layout),
// each captured at 2× and scaled down to the listing's exact size.
//
// Stub: the throwaway profile has no Sync login, so the one seam to Sync is replaced. The view's only Sync
// call is getSyncAccess(this.app) in src/sync-api.ts, which reads the core Sync plugin through
// app.internalPlugins.getEnabledPluginById("sync"). The script gives the open view instance an `app` whose
// getEnabledPluginById("sync") returns a stand-in with a made-up list of deleted files, made-up version
// history and made-up content. getSyncAccess, its shape checks and every part of the UI are the real plugin's.
// The stand-in's restoreVersion refuses, the script never clicks Restore, and the harness blocks all network
// requests that are not local, so nothing can reach or change a Sync server.
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";

import { launchObsidian } from "./obsidian-harness.mjs";

const OUT = process.argv[2];
if (!OUT) throw new Error("Usage: node tests/listing-screenshots.mjs <out-dir>");
mkdirSync(OUT, { recursive: true });

const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;
const MAC = "MacBook Air",
  PHONE = "iPhone 16",
  TABLET = "iPad mini",
  PC = "Office PC";

// Made-up deleted files: [path, deleted how long ago, device, content (null: Sync kept no content)].
const DELETED = [
  [
    "Projects/Garden shed/Materials list.md",
    2.5 * HOUR,
    MAC,
    `# Materials list

Shed is 2.4 × 1.8 m, pent roof, door on the long side.

| Item | Qty | Note |
| --- | --- | --- |
| 45 × 95 mm studs, 2.4 m | 18 | treated |
| OSB 18 mm sheets | 6 | floor and roof |
| Shiplap cladding, 3 m | 40 | order 10% extra |
| Roofing felt roll | 2 | |
| Galvanised screws 5 × 70 | 1 box | |

## Still to decide

- [x] Concrete pads or ground screws → **ground screws**
- [ ] Window on the south side?
- [ ] Paint colour (sage or charcoal)

> Ask at the timber yard about offcuts for the shelves.
`,
  ],
  [
    "Projects/Garden shed/Build log.md",
    2.6 * HOUR,
    MAC,
    `# Build log

**Sat 15 Nov.** Levelled the ground and set six ground screws. Two needed a second go.

**Sun 16 Nov.** Floor frame up and square (diagonals within 3 mm). OSB on.

**Sat 22 Nov.** Back wall framed. Rain from 2 pm, covered everything.
`,
  ],
  ["Projects/Garden shed/Old cutting plan.md", 9 * DAY, PC, null],
  ["Attachments/shed-plan.png", 2.7 * HOUR, MAC, "image"],
  [
    "Projects/Website relaunch/Launch checklist.md",
    1.2 * DAY,
    PC,
    `# Launch checklist

- [x] Redirects from the old URLs
- [x] New favicon and social image
- [ ] Check every form on a phone
- [ ] Announce in the newsletter
`,
  ],
  [
    "Projects/Website relaunch/Homepage copy draft.md",
    1.3 * DAY,
    PC,
    `# Homepage copy

Headline: *Plan less, make more.*

Three short sections: what it does, who it is for, what it costs.
`,
  ],
  ["Projects/Website relaunch/Old sitemap.canvas", 12 * DAY, PC, '{"nodes":[],"edges":[]}'],
  [
    "Projects/Book club/Reading order 2026.md",
    20 * DAY,
    TABLET,
    "# Reading order 2026\n\n1. The Overstory\n2. Piranesi\n3. A Gentleman in Moscow\n",
  ],
  [
    "Journal/2026/2026-11-30.md",
    3 * DAY,
    PHONE,
    "# Sunday 30 November\n\nSlow morning. Finished the back wall of the shed before the rain.\n",
  ],
  [
    "Journal/2026/2026-11-21.md",
    5 * DAY,
    PHONE,
    "# Friday 21 November\n\nDentist at 9. Afternoon on the launch checklist.\n",
  ],
  ["Journal/2026/2026-10-30.md", 26 * DAY, PHONE, null],
  [
    "Journal/Weekly review template.md",
    14 * DAY,
    MAC,
    "# Weekly review\n\n- What went well?\n- What got stuck?\n- Three priorities for next week\n",
  ],
  [
    "Recipes/Lemon ricotta pancakes.md",
    6 * HOUR,
    TABLET,
    `# Lemon ricotta pancakes

Serves 2. Rest the batter for 10 minutes.

## Ingredients

- 250 g ricotta
- 2 eggs, separated
- 60 g flour, 1 tsp baking powder
- Zest of 1 lemon, pinch of salt

## Method

1. Whisk ricotta, yolks, zest and flour.
2. Beat the whites to soft peaks and fold in.
3. Cook small pancakes on medium heat, 2 minutes a side.
`,
  ],
  [
    "Recipes/Weeknight dal.md",
    6.2 * HOUR,
    TABLET,
    "# Weeknight dal\n\nRed lentils, onion, garlic, ginger, cumin, turmeric, tinned tomatoes. 25 minutes.\n",
  ],
  [
    "Recipes/Sourdough starter notes.md",
    4 * DAY,
    PHONE,
    "# Starter notes\n\nFeed 1:1:1 at 9 pm. Doubles in about 6 hours at 22 °C.\n",
  ],
  ["Recipes/Apple cake.md", 8 * DAY, TABLET, "# Apple cake\n\nThree apples, sliced thin. 180 °C for 50 minutes.\n"],
  ["Recipes/Shopping list.md", 10 * HOUR, PHONE, "# Shopping list\n\n- Lemons\n- Ricotta\n- Red lentils\n"],
  ["Attachments/pancakes.jpg", 6.3 * HOUR, TABLET, null],
  ["Attachments/lumber-receipt.pdf", 7 * DAY, PHONE, null],
  ["Attachments/voice-memo-0412.m4a", 18 * DAY, PHONE, "binary"],
  [
    "Meetings/2026-11-25 Planning.md",
    2 * DAY,
    PC,
    "# Planning, 25 Nov\n\n- Launch moves to 9 Dec\n- Newsletter draft by Friday\n",
  ],
  [
    "Meetings/2026-11-18 Design sync.md",
    9 * DAY,
    PC,
    "# Design sync, 18 Nov\n\nAgreed on the new colour palette and the card layout.\n",
  ],
  ["Meetings/1-on-1 notes.md", 15 * DAY, PC, "# 1-on-1 notes\n\nGoals for Q1, training budget, conference in March.\n"],
  [
    "Areas/Health/Running plan.md",
    11 * DAY,
    PHONE,
    "# Running plan\n\nTue 5 km easy · Thu intervals · Sun 10 km long.\n",
  ],
  ["Areas/Home/Boiler service.md", 22 * DAY, MAC, "# Boiler service\n\nBooked for 12 January, 8–10 am.\n"],
  ["Inbox.md", 30 * HOUR, MAC, "# Inbox\n\n- Call the timber yard\n- Return library books\n"],
];

// Notes that still exist, so the vault and the folder picker look lived-in.
const files = {
  "Home.md": "# Home\n\n[[Projects/Garden shed/Shed overview|Garden shed]] · [[Recipes/Index|Recipes]]\n",
  "Projects/Garden shed/Shed overview.md": "# Garden shed\n\nPent-roof shed, 2.4 × 1.8 m.\n",
  "Projects/Website relaunch/Overview.md": "# Website relaunch\n\nLaunch on 9 December.\n",
  "Recipes/Index.md": "# Recipes\n\nFavourites and experiments.\n",
  "Journal/2026/2026-12-01.md": "# Monday 1 December\n\nCold and bright.\n",
  "Meetings/Index.md": "# Meetings\n",
  "Areas/Health/Overview.md": "# Health\n",
  "Attachments/.keep": "",
};

const { page, close } = await launchObsidian({ files, app: { settingsPopoutWindow: false } });
try {
  const session = await page.context().newCDPSession(page);
  let size = { width: 1200, height: 800 };
  const setSize = async (width, height) => {
    size = { width, height };
    await session.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 2, mobile: false });
  };
  const shot = async (name) => {
    await page.evaluate(() => document.activeElement?.blur?.());
    await page.mouse.move(size.width - 2, size.height - 2);
    await page.waitForTimeout(700);
    const file = path.join(OUT, `${name}.png`);
    await page.screenshot({ path: file });
    const scale = name.startsWith("mobile") ? 2 : 1;
    execFileSync("sips", ["--resampleHeightWidth", String(size.height * scale), String(size.width * scale), file], {
      stdio: "ignore",
    });
    console.log("Wrote", file);
  };

  // The Sync stand-in lives in the page; it is installed again if the mobile switch reloads the page.
  const installStandIn = () =>
    page.evaluate(
      async ({ deleted }) => {
        if (window.__listingApp) return;
        const now = Date.now();
        const encoder = new TextEncoder();
        const shedPlan = async () => {
          const canvas = new OffscreenCanvas(900, 600);
          const c = canvas.getContext("2d");
          c.fillStyle = "#f7f4ec";
          c.fillRect(0, 0, 900, 600);
          c.strokeStyle = "#d9d2c1";
          c.lineWidth = 1;
          for (let x = 0; x <= 900; x += 30) {
            c.beginPath();
            c.moveTo(x, 0);
            c.lineTo(x, 600);
            c.stroke();
          }
          for (let y = 0; y <= 600; y += 30) {
            c.beginPath();
            c.moveTo(0, y);
            c.lineTo(900, y);
            c.stroke();
          }
          c.strokeStyle = "#2f4858";
          c.lineWidth = 6;
          c.strokeRect(150, 120, 600, 360);
          c.lineWidth = 3;
          for (let x = 150; x <= 750; x += 75) {
            c.beginPath();
            c.moveTo(x, 120);
            c.lineTo(x, 480);
            c.stroke();
          }
          c.fillStyle = "#f7f4ec";
          c.fillRect(390, 474, 120, 12);
          c.strokeStyle = "#c2410c";
          c.lineWidth = 4;
          c.beginPath();
          c.arc(390, 480, 120, -Math.PI / 2, 0);
          c.stroke();
          c.fillStyle = "#2f4858";
          c.font = "600 30px -apple-system, sans-serif";
          c.textAlign = "center";
          c.fillText("Garden shed: floor plan", 450, 70);
          c.font = "24px -apple-system, sans-serif";
          c.fillText("2.4 m", 450, 540);
          c.save();
          c.translate(110, 300);
          c.rotate(-Math.PI / 2);
          c.fillText("1.8 m", 0, 0);
          c.restore();
          c.fillText("door", 450, 455);
          return (await canvas.convertToBlob({ type: "image/png" })).arrayBuffer();
        };
        const records = [],
          history = new Map(),
          content = new Map();
        let uid = 1000;
        for (const [path, ago, device, body] of deleted) {
          const ts = Math.round(now - ago);
          const recordUid = uid++;
          const items = [{ uid: recordUid, path, ts, size: 0, device, deleted: true, folder: false, relatedpath: "" }];
          let bytes = null;
          if (body === "image") bytes = await shedPlan();
          else if (body === "binary") bytes = new Uint8Array(184320).buffer;
          else if (body !== null) bytes = encoder.encode(body).buffer;
          if (bytes) {
            for (const [offset, device2] of [
              [40 * 60 * 1000, device],
              [2.2 * 24 * 3600 * 1000, device === "iPhone 16" ? "MacBook Air" : device],
            ]) {
              const versionUid = uid++;
              items.push({
                uid: versionUid,
                path,
                ts: ts - offset,
                size: bytes.byteLength,
                device: device2,
                deleted: false,
                folder: false,
                relatedpath: "",
              });
              content.set(versionUid, bytes);
            }
          }
          records.push({
            uid: recordUid,
            path,
            ts,
            size: bytes?.byteLength ?? 0,
            device,
            deleted: true,
            folder: false,
          });
          history.set(path, items);
        }
        const stand_in = {
          getRemoteVaultId: () => "listing-demo-vault",
          getServer: async () => ({ listDeleted: async () => records.map((record) => ({ ...record })) }),
          getHistory: async (path) => ({ items: (history.get(path) ?? []).map((item) => ({ ...item })), more: false }),
          getContentForVersion: async (versionUid) => content.get(versionUid).slice(0),
          restoreVersion: async () => {
            throw new Error("Restore is disabled in the listing screenshots.");
          },
          showVersionHistory: () => {},
        };
        const registry = {
          getEnabledPluginById: (id) => (id === "sync" ? stand_in : app.internalPlugins.getEnabledPluginById(id)),
        };
        window.__listingApp = new Proxy(app, {
          get: (target, key) => (key === "internalPlugins" ? registry : Reflect.get(target, key, target)),
        });
      },
      { deleted: DELETED },
    );
  await installStandIn();

  /** Opens the plugin's view, points its Sync access at the stand-in, and loads the list. */
  const openTrash = async () => {
    await page.evaluate(async () => {
      await app.plugins.getPlugin("trash-explorer-for-sync").openView();
      const view = app.workspace.getLeavesOfType("trash-explorer-for-sync")[0].view;
      if (view.app !== window.__listingApp) {
        view.app = window.__listingApp;
        await view.reload();
      }
    });
    await page.waitForFunction(
      () => document.querySelectorAll(".trash-explorer-scroll .trash-explorer-cell-name").length > 0,
      undefined,
      { timeout: 20000 },
    );
  };
  // Sync is asked only about the rows on screen, so only those must have their Content badge.
  const settle = () =>
    page
      .waitForFunction(
        () => {
          const scroll = document.querySelector(".trash-explorer-scroll")?.getBoundingClientRect();
          return (
            scroll &&
            ![...document.querySelectorAll(".trash-explorer-badge.mod-checking")].some((b) => {
              const r = b.getBoundingClientRect();
              return r.height > 0 && r.top < scroll.bottom && r.bottom > scroll.top;
            }) &&
            !document.querySelector(".trash-explorer-preview-pane")?.textContent?.includes("Loading")
          );
        },
        undefined,
        { timeout: 20000 },
      )
      .then(() => page.waitForTimeout(400));
  const search = async (text) => {
    const input = page.locator(".trash-explorer-search input");
    await input.fill("");
    await input.pressSequentially(text, { delay: 30 });
    await page.waitForTimeout(400);
  };
  const row = (name) => page.locator(".trash-explorer-scroll .trash-explorer-cell-name", { hasText: name }).first();

  await setSize(1200, 800);
  await page.evaluate(() => app.workspace.leftSplit.collapse());
  await openTrash();
  await settle();

  // Desktop 1: a search, the Content column, and a rendered Markdown preview.
  await search("shed");
  await settle();
  await row("Materials list").click();
  await settle();
  await shot("desktop-1");

  // Desktop 2: grouped by folder, with a few folders open and an image preview.
  await page.evaluate(() => app.workspace.getLeavesOfType("trash-explorer-for-sync")[0].view.closePreview());
  await search("");
  await page.locator('.trash-explorer-toolbar button[aria-label="Group by folder"]').click();
  await page.waitForTimeout(300);
  for (const folder of ["Projects", "Garden shed", "Recipes"]) {
    await page
      .locator(".trash-explorer-scroll .is-folder .trash-explorer-name", { hasText: new RegExp(`^${folder}$`) })
      .first()
      .click();
    await page.waitForTimeout(250);
  }
  await page.locator(".trash-explorer-scroll .trash-explorer-cell-name", { hasText: "Attachments" }).first().click();
  await page.waitForTimeout(250);
  await row("shed-plan.png").click();
  await settle();
  await shot("desktop-2");

  // Desktop 3: back to the list, a recipe open, several files checked, the bulk restore bar.
  await page.locator('.trash-explorer-toolbar button[aria-label="Show as list"]').click();
  await page.waitForTimeout(300);
  await row("Lemon ricotta pancakes").click();
  await settle();
  for (const name of ["Lemon ricotta pancakes", "Weeknight dal", "Shopping list", "Inbox"]) {
    await page
      .locator(".trash-explorer-scroll .is-file", { hasText: name })
      .first()
      .locator("input[type=checkbox]")
      .click();
    await page.waitForTimeout(150);
  }
  await settle();
  await shot("desktop-3");
  await page.locator(".trash-explorer-status button", { hasText: "Clear selection" }).click();

  // Mobile: Obsidian's own mobile layout at a phone's width.
  await page.evaluate(() => app.emulateMobile(true));
  await page.waitForFunction(() => document.body.classList.contains("is-mobile"), undefined, { timeout: 30000 });
  await setSize(450, 800);
  await page.waitForTimeout(1500);
  await page.waitForFunction(() => window.app?.workspace?.layoutReady, undefined, { timeout: 30000 });
  await installStandIn();
  await page.evaluate(() => app.workspace.leftSplit.collapse());
  await openTrash();
  await settle();

  const visible = (selector) =>
    page.evaluate((selector) => {
      const el = document.querySelector(selector);
      return Boolean(el && el.getBoundingClientRect().height > 0);
    }, selector);

  // Mobile 1: the list with a search and the filters.
  await search("2026");
  await settle();
  // The status line must clear Obsidian's floating navigation bar.
  const statusGap = await page.evaluate(() => {
    const status = document.querySelector(".trash-explorer-status");
    const nav = document.querySelector(".mobile-navbar");
    if (!status || !nav) throw new Error("Status line or mobile navigation bar not found.");
    return Math.round(nav.getBoundingClientRect().top - status.getBoundingClientRect().bottom);
  });
  if (statusGap < 0) throw new Error(`Status line sits ${-statusGap}px under the navigation bar.`);
  console.log("PASS: status line clears the navigation bar by", statusGap, "px");
  await shot("mobile-1");

  // Mobile 2: a note's preview with its Restore buttons. Search and filters give it the screen.
  await search("recipes");
  await settle();
  await row("Lemon ricotta pancakes").click();
  await settle();
  if ((await visible(".trash-explorer-filters")) || (await visible(".trash-explorer-search")))
    throw new Error("Search or filters still shown above the preview.");
  console.log("PASS: search and filters hidden while the preview is open");
  await shot("mobile-2");
  await page.locator(".trash-explorer-back").click();
  await page.waitForTimeout(300);
  if (!(await visible(".trash-explorer-filters")) || !(await visible(".trash-explorer-search")))
    throw new Error("Back did not bring search and filters back.");
  console.log("PASS: back returns to the list with search and filters");
  await page.evaluate(() => app.emulateMobile(false));
} catch (error) {
  if (process.env.LISTING_DEBUG) {
    await page.screenshot({ path: process.env.LISTING_DEBUG }).catch(() => {});
    console.error(
      await page.evaluate(() => document.querySelector(".trash-explorer")?.innerText.slice(0, 2000)).catch(() => ""),
    );
  }
  throw error;
} finally {
  await close();
}
