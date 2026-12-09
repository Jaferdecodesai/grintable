# GrinTable home v15 (9 Dec 2026, Asia/Dubai)

From Jafer's 11:46 AM note: "make the video to align with the images for the restaurant section." v14 stays untouched (rollback deployment b43f483e).

- Restaurant section only, new stylesheet `styles/v15.css` (copy of v14.css plus the rules below).
- Desktop and tablet (721 px and up, video beside the slider): the grid uses subgrid rows so the kitchen video sits in the card row, below the counter/controls bar. Video height = card height (`--cx-h`), top and bottom edges match. The column gap equals the gap between cards (`--v9-gap`).
- The video box uses the file's own ratio 540:856 (about 0.631), not 9:16, with `object-fit: contain`, so nothing is cropped. The file itself is not 9:16 (source Kitchen.mov is 1080x1710).
- Mobile (720 px and below): video stays first, left-aligned, width 82% of the content column, the same as the slider cards, same 0 radius.
- Video file, autoplay, muted loop and pause button unchanged.

# Earlier: GrinTable home v14 (8 Dec 2026, Asia/Dubai)

From Jafer's 9:51 PM note: he re-uploaded the restaurant images as 4:5 in the Drive "Restaurants Images" folder; use them as-is, keep the video, show the outdoor image then the image with "space" written on it. v13 stays untouched (rollback deployment e4b227fc).

- All six image files in the Drive restaurant folder were modified 17:47 UTC (21:47 Dubai) on 8 Dec, replacing the earlier versions: IMG_3835, 3939, 3940, 3941, 3942, 3945. IMG_3836 (night exterior) and IMG_3944 are no longer in the folder. All six are 4:5 (0.7999 to 0.8003).
- The Restaurant slider now uses only Jafer's new set, converted to webp (560 and up to 1000 wide) with no crop and no zoom, aspect ratio kept exactly. IMG_3945 is only 580 px wide, so its largest export is 580 wide (no upscaling).
- Order: 1 outdoor star exterior (IMG_3835), 2 "The Space" (IMG_3940), 3 dining hall (IMG_3945), 4 reception (IMG_3939), 5 booths (IMG_3941), 6 arched wall seating (IMG_3942, new to the slider).
- Kitchen video and its layout unchanged. Slider cards stay 4:5 and equal height.

# Earlier: GrinTable home v13 (8 Dec 2026, Asia/Dubai)

From Jafer's 8:07 PM and 8:26 PM feedback on live v12. v12 stays untouched (rollback deployment 29f73b52).

- Signature dishes: every image is now cover-cropped (zoomed) to fill the 4:5 card. The blurred fill from v12 is gone. Focal point per image chosen so the food and as much of the printed dish name as possible stay in frame (sideways shift on Ayakura Fry, Meals Ready, Enchanting Tawa Fish, Pasta Escalope Chicken, Pandan Chicken, Banana Leaf Wrapped Thai Fish, Fattoush). Re-exported webp with srcset (560, 1000).
- Dish order unchanged: the Drive "Signature dishes" folder was re-listed and holds the same 37 files already on the box (newest 13:25 UTC), so no new dish files were found.
- The Restaurant: the night exterior (IMG_3836) is removed. The carousel now starts with the Christmas star exterior (IMG_3835), then the interiors (5 photos). The carousel is switched from 3:2 to 4:5 portrait for all 5 photos, matching dishes, catering and team. The star crop now holds the whole lit star and the sign (the source photo itself cuts the right end of the sign). All restaurant images re-exported at 560 and 1000 wide, 4:5.

# Earlier: GrinTable home v12 (8 Dec 2026, Asia/Dubai)

From Jafer's 7:40 PM feedback on live v11. v11 stays untouched (rollback deployment 37dcc45d).

- One size per slider, enforced in CSS and by re-exported webp (srcset): Signature dishes 4:5, The Restaurant 3:2, Catering photos 4:5, Team 4:5, Reviews photos 4:3, event videos 9:16. Printed text on dish graphics is kept: cover-crop when little is lost, otherwise the whole image sits over a blurred copy of itself.
- Catering & Banquets: three 9:16 videos side by side on desktop; on mobile they are a carousel (one per slide) using the shared component. A video pauses when its slide leaves view; native controls, sound, one-at-a-time and preload="metadata" kept. Below, a catering photo carousel (all one size), then the unified enquiry form.
- The Restaurant (was "Inside GrinTable"): kitchen video first in a fixed 9:16 frame, then one carousel, outdoor photos first and interiors after. Desktop: video beside the carousel.
- Everything else as v11: "GrinTable" one word, no autoplay anywhere, one enquiry form.
- Self-check fix: the restaurant carousel stretched to 3,900 px inside the desktop grid (margin:auto on a grid item); now width-constrained.
- QA: no overflow at 1440/1024/720/390/320, no console errors, no 404s, no AA contrast failures; card sizes measured identical per slider at 1440, 1024 and 390.

# Earlier: GrinTable home v11 (8 Dec 2026, Asia/Dubai)

From Jafer's 6:42 PM feedback on live v10. v10 stays untouched (rollback).

- Brand: "GrinTable" (one word) in all page text, headings, title, meta, alt text, aria labels and footer. Verbatim review quotes keep the customers' wording.
- One shared carousel (scroll-snap, 48px prev/next, arrow/Home/End keys, counter, progress bar, swipe, no autoplay) now drives Signature dishes, Inside GrinTable, Catering & Banquets photos, the team and Reviews.
- Signature dishes: dish names removed from the page. 37 original images, text intact, natural aspect (no crop), in the slider. Featured card, grid and "See all dishes" removed.
- Restaurant is now "Inside GrinTable": a 7-slide slider led by the kitchen loop, with the dining hall, reception, exteriors, booths and "The Space".
- Catering & Banquets: three full-length videos (Business Conference, Birthday Celebration, Team Outing) with sound, native controls, poster, preload metadata, one plays at a time; source portrait aspect kept inside a full-width stage. Photos below in the slider. Unified enquiry form unchanged at the end.
- Team: "Women of GrinTable" and the spotlight block removed; 12 photos in one "people behind the table" slider.
- Self-check fixes: reviews counter noun, reviews slider width matched to the others, stage poster path, video duration labels match the player.

# Grin Table home v10 (live build, 8 Dec 2026, Asia/Dubai)

Built from a copy of home-v8. Deployed to grintable.aqionlabs.ai (Cloudflare Pages project `grintable`) with Jafer's authorisation.

- Removed table reservations everywhere: nav and mobile CTA, hero button, reserve section, footer "Reserve" column and button, action bar, dialogs and JS. Header CTA is now "Enquire"; hero button is "See the menu"; footer column is "Contact".
- Merged Catering and Banquet Booking into one section, "Catering & Banquets" (`#events`), with its media grid (conference video loop + 3 catering photos + a guest-free exterior shot). Nav: Menu, Restaurant, Catering & Banquets, Team, Careers.
- One enquiry form at the end of that section: a segmented Catering / Banquet Booking choice reveals the matching fields; shared date (calendar), guests, name and mobile; inline errors; submit label follows the choice. Front end only (asks to call), as before. Removed the v8 quick banquet widget and the two dialogs.
- Restaurant: mosaic with the kitchen video loop and 4 Drive interiors/exterior. Removed the Instagram gallery photos (guests visible) and the award line pending wording.
- Video: muted, playsinline, loop, preload none; loads and plays only in view; 44px pause/play button on each (WCAG 2.2.2); reduced motion shows the poster until play.
- Every image slot now holds a real photo: 34 dishes (featured Signature Shrimps, 8 first-set, rest behind "See all dishes"), 10 review photos, team spotlight, 8 Women of Grin Table photos. WebP with srcset (480 / up to 900 px).
- No visible [CONFIRM] / [PLACEHOLDER] text; unconfirmed items hidden and listed in CREDITS.md. Removed "Meet Our Team" and Careers page links (pages don't exist).
- Self-critique fixes: featured dish enlarged to 7/5 split; Women photo 01 recropped so the face isn't cut; section background calmed from peach-300 to peach-100; featured link now opens the dishes drawer.

# Grin Table home v8 (local preview only; not deployed)

Built 7 December 2026 (Asia/Dubai) from a copy of home-v7. home-v7, home-v6, deploy-v6 and github-grintable were not touched. Nothing was published, deployed or pushed.

Brief (client spec 3.2, relayed by Jafer): redesign the homepage in the stated section order; use a cinematic full-width hero with a prominent Reserve button and a new real photograph; use live Instagram images in each section; keep the beige/light theme and the v7 type and restraint (Zaitoon and Eleven Madison Park). No illustrations, no stock, no generated images.

## Order

Hero → Signature dishes → Customer reviews → Restaurant images → Catering → Banquet booking → Behind the team → Careers → Reserve → Footer.

The standalone Story chapter from v7 is not in the spec and was dropped. Chapter numbers were dropped with it.

## This finishing pass (after the first v8 draft)

1. Dish feature cards share a CSS grid with equal 4:5 photographs and a reserved marker row, so the two titles sit on one baseline. The earlier margin hack on the second title is gone.
2. The gap under the hero is a single rhythm: the hero’s bottom padding and the dishes’ top padding no longer stack two full section paddings.
3. The two real dish photographs are the feature. The four typographic dishes (Seafood platter, Malabar biryani, Al Faham, Fish meals) sit underneath as a quieter menu list, with a “View full menu” link marked [CONFIRM].
4. The gallery is a 2×2 of modest 4:5 plates (max 312 CSS pixels wide, so 640-pixel reel covers are never upscaled). It now includes the dining hall, lounge, hosting booth, and an entrance-doorway detail that is not a repeat of the hero.
5. Catering copy is given more of the row (text column is now the larger share, measure up to 56ch). The 390 layout was tightened: hero crop and height, feature cards capped at 320px, gallery stacked at 320px, full-width primary buttons, and extra footer space above the action bar.
6. `CREDITS.md` records every image, its post URL, its owner, and permission status. This changelog replaces the stale v7 file that was copied into the folder.
7. WCAG 2.2 checks (contrast, focus, dialogs, reduced motion, target size) and a Critiquito-style self-check were run on the finished page; fixes are listed below.

## Images

Nine real photographs, listed with sources in `CREDITS.md`. The hero is Cognition Design Studio’s dusk entrance from 12 December 2025, chosen because it is the only landscape, high-resolution frame with the Grin Table sign fully legible. It dissolves into the beige so the headline and a tomato Reserve button sit on the paper below.

## Copy

Existing site copy is kept where it fits (headline, lede, the four typographic dishes, reviews, catering and banquet body, team, careers intro, reserve, footer). New short lines are the two Instagram captions used as dish descriptions, and the “[PLACEHOLDER] Open role title” rows. No other copy was invented.

## Behaviour kept from v7

Opening veil (with reduced-motion skip and keyboard/pointer skip), custom calendars, catering and banquet dialogs, the smoke reveal on those dialogs and on Reserve, and front-end-only form handling. The new banquet widget (date, guests, mobile) validates on the page and passes the three answers into the existing event dialog; nothing is submitted.

## Accessibility fixes in this pass

- Text and button contrast rechecked against WCAG 2.2 AA (see the report). Tomato Reserve buttons keep jungle-900 type (5.69:1).
- `[CONFIRM]` markers are 13px, not 11px.
- Text links and the dialog Close control meet the 24px / 44px target floors.
- Opening a dialog focuses the first control; closing still returns focus. The mobile menu traps Tab and focuses the first link when it opens.
- `scroll-margin-top` keeps focused targets clear of the sticky header.
- Reduced motion still skips the veil and the hero settle, and shows the page at once.

## Not done / still open

Listed in the handoff: [CONFIRM] and [PLACEHOLDER] items, third-party photo permission, and the soft reel-cover sources. An independent Critiquito pass by the critique bot itself has not been run; the self-check in this pass used Critiquito’s severity scale.

## Measured checks (7 December 2026, Asia/Dubai)

Layout
- Dish feature titles share a baseline at y = 1579 px on a 1440-wide viewport. Photographs are both 320 × 400 CSS pixels (4:5).
- Document scroll width equals the viewport at 1440 and at 390 (no horizontal overflow).

Contrast (WCAG 2.2 AA)
- Hero title 10.04:1, body 14.04:1, muted text 6.91:1, labels 10.04:1, all on ivory #FBF6EC.
- Tomato Reserve button, jungle-900 type: 5.69:1 at 14 px / 600 (passes 4.5:1).
- [CONFIRM] chip 6.01:1. Footer peach headings 10.07:1, cream body 12.44:1 on jungle-800.

Focus, dialogs, motion, targets
- First Tab reaches the skip link and, during the intro, dismisses the veil.
- Catering and banquet dialogs open with the first field focused, trap Tab, close on Escape, and return focus to the opener.
- The banquet widget carries date, guests and mobile into the event dialog; nothing is submitted.
- prefers-reduced-motion: no veil class, veil is display:none, hero type is visible at once.
- The page remains visible if JavaScript is off.
- Interactive controls measured at or above 24 × 24 px (text links) and 44 × 44 px (buttons, Close, nav, date).

Self-check (Critiquito scale)
- Blockers found and fixed in this pass: misaligned dish titles; 390 px horizontal overflow from a nowrap [CONFIRM] line and reserve smoke; dialog Tab leak and focus not returning to the opener.
- No remaining blockers on the preview.
- Worth-fixing items left are content, not layout: third-party and guest-photo permission, missing menu / team / careers pages, and placeholder job titles.

## 7 December 2026, later pass (Asia/Dubai) — careers and own-photo swap

Still a local preview only. home-v7 and the live site were not touched.

- Careers stays in the page and in the nav, with its heading and intro kept. The three placeholder job rows and the visible [CONFIRM] careers-page note are gone. In their place: one short invitation line (marked [PLACEHOLDER] in an HTML comment only) and a “Work with Grin Table” outline button that calls 095264 48899, the number already used on the site. There is no mailto or WhatsApp link on the site, and no general enquiry dialog, so the existing telephone number is the contact.
- The three third-party photographs (hero, lounge, entrance) by Cognition Design Studio / @turtlearts_photography were replaced with frames from @grintable_restaurant’s own reels, as listed in CREDITS.md. The hero is a 1280×720 video frame, cropped to 1240×618. The new lounge and entrance are different frames from one 720×1280 reel, cropped to 4:5. No Cognition image is referenced in the HTML or CSS.
- Alt text, CREDITS.md and this changelog were updated. The rest of the v8 design and copy is unchanged.

## 7 December 2026, afternoon (Asia/Dubai) — hero A vs B, and the fading nav

Still a local preview only. A rollback copy of the previous v8 is at `/workspace/green-table/home-v8-prev2/`.

- Hero comparison: candidate A is the first-draft dusk storefront (`DSKm9LKklT8.jpg`, 1440×960). Candidate B is Jafer’s iPhone screenshot of the night facade, cropped to 1320×2270 to remove the status bar, the expand icon and the Add-comment bar. Both were rendered in the v8 layout at 1440 and 390 (`screenshots/hero-compare-A-1440.png`, `-A-390`, `-B-1440`, `-B-390`). **A wins** (see the handoff for the reason). The family-meal reel frame is no longer the hero; it remains in the prev2 backup.
- The top navigation no longer sits on a hard ivory bar over the photo. Over the hero it uses a soft charcoal scrim (`--nav-scrim-from/mid/to`) and ivory type plus the on-dark lockup. After the hero it becomes the solid ivory bar with the on-light lockup and a light shadow, in 220ms, with no layout shift. `prefers-reduced-motion` drops the transition. Focus rings stay visible (2px, currentColor). Tokens are in v8.css for later tuning.
- CREDITS.md notes the third-party hero and the [CONFIRM permission] line.

## 7 December 2026, later afternoon (Asia/Dubai) — nav scrim spec and Critiquito GT-018–027

Still a local preview only. Nothing was published, deployed or pushed.

- The nav follows figma bro’s 7 December candidate A spec: the charcoal scrim is painted on `header::before`, holds full alpha through the bar (`--nav-scrim-hold`: 88 / 72 / 64 px) and fades to 0 at `--nav-scrim-h` (140 / 120 / 112). Tokens: `--nav-scrim-from: rgba(18,16,14,.64)`, `--nav-fg: #FBF6EC`. Over the hero the peach on-dark lockup and ivory type sit on the scrim. There is no `backdrop-filter`.
- On scroll, the bar becomes solid ivory `#FBF6EC` with jungle type and the specified shadow, in 220ms `cubic-bezier(.2,.8,.2,1)`. The flip happens once `.hero-photo`’s top is `<= -80` px (or the menu is open). Ivory is transitioned as `background-color` from zero-alpha ivory (not the `transparent` keyword, which interpolates through black). The gradient is never transitioned into a solid. `prefers-reduced-motion` still sets `transition: none`.
- GT-018: the dish-card subgrid / `grid-row: 1 / span 4` rule is scoped to `min-width: 721px`. At 720, 390 and 320 the cards stack with `grid-row: auto` and no subgrid, and no longer overlap.
- GT-019: the mobile-menu Reserve is tomato `#FF634A` with jungle-900 type, full width, `min-height: 52px`.
- GT-022: at desktop the hero is shifted 56px left (`width: calc(100% + 56px); margin-left: -56px`) and sits at `object-position: 50% 68%`, so the pale left wall sliver is gone and the portal lintel is in frame. The sign letters stay whole and clear of the beige fade. The source asset was not recropped.
- GT-023: at 390 and 320 the crop is `object-position: 22% 68%` (chosen by eye over the spec’s `28% 72%`) with a slightly taller photo (`clamp(300px, 52svh, 440px)`), so more of the portal is visible and the sign stays out of the muddy part of the fade.
- GT-024: a compact header Reserve sits to the left of the hamburger from 1100px down to and including 720px. Below 720px it is in the menu only.
- GT-025: the `[CONFIRM]` chip under “Chef’s recommendation” sits on its own line and no longer overlaps “Pidi Kozhi Porichathu”.
- GT-026: “See the menu” has a 44px hit area.
- GT-027: the header Reserve uses a peach focus ring in the scrim state, distinct from its ivory border; the jungle ring on the solid bar is unchanged.
- Official screenshots in `screenshots/` were retaken (1440 and 390 hero and full page, 1440 scrolled, a 110ms mid-fade frame, and dish shots at 390 and 320). Overflow is still 0 at 1440, 390 and 320.

## 7 December 2026, evening (Asia/Dubai) — GT-023 crop nudge and GT-028 chip

Still a local preview only. Nothing was published, deployed or pushed.

- GT-023: at 390 and 320 the hero crop is `object-position: 18% 68%` (moved from 22% 68%, chosen by eye). The leftover arcade sliver past the right-hand window frame is gone; the portal niche and the sign letters stay whole.
- GT-028: the `[CONFIRM]` chip is `flex-basis: auto; width: max-content; align-self: flex-start`, so it is a compact label (~88 px) rather than a full-width dashed bar at 720 and 390. At 1440 it still sits on its own line and does not overlap “Pidi Kozhi Porichathu”.
- Retaken: `screenshots/v8-mobile-390-hero.png`, `v8-mobile-320-hero.png`, `v8-mobile-390-dishes.png`, `v8-desktop-1440-hero.png`. No horizontal overflow at 1440, 390 or 320.

## 8 December 2026 (Asia/Dubai) — homepage restructured into eight sections

Still a local preview only. Nothing was published, deployed or pushed. Rollback copy: `/workspace/green-table/home-v8-prev3/`. Served at http://127.0.0.1:8792/index.html.

**Section order as built:** 1 Hero (untouched) · 2 Signature Dishes (`#dishes`) · 3 Customer Reviews (`#reviews`) · 4 Restaurant (`#restaurant`) · 5 Catering (`#catering`) · 6 Banquet Booking (`#banquets`) · 7 Behind the Team (`#team`, with “Women of Grin Table”) · 8 Careers (`#careers`). The existing Reserve section and footer stay after Careers because the header and menu Reserve buttons point to `#reserve`.

- Generated by `tools/build_v9_sections.py` (spliced into `index.html`); new styles in `styles/v9.css` (loaded last); `scripts/main.js` gained the image-slot loader, placeholder-link handler and the reviews carousel.
- **Removed or replaced:** the two-card dish pair and the typographic dish list (list moved into the “Also on the menu” note and “See all dishes”); “Notes from the table” quote pair (replaced by the carousel); the Gallery section (replaced by Restaurant, reusing the same four photos); the split catering/team block (now two sections); the old banquet widget with phone and guest-count fields (replaced by date, guests, occasion); the Careers `.roles` list that was hidden is now shown with three [PLACEHOLDER] roles. Nav: Gallery → Restaurant; footer gets a Restaurant link.
- **Signature Dishes:** featured Chef’s Special (dish-01, [CONFIRM]), a curated grid of 8 (dish-03, 02, 18, 07, 17, 09, 06, 14), then a native `<details>` “See all dishes” with grouped scroll-snap rails (Kerala plates, Starters and mains, Desserts, Drinks). 4 → 2 → 1 columns; on mobile the grid becomes 112px-thumbnail rows.
- **Reviews:** accessible carousel (region + aria-roledescription, scroll-snap swipe, 48px prev/next with aria-disabled, ArrowLeft/Right/Home/End on the focusable track, live “Review N of 10” counter, progress bar, no autoplay, no smooth scrolling under reduced motion). Ten featured reviewers; quote, date and photo are [PLACEHOLDER] until the screenshots land.
- **Team:** existing chef still as the lead, two B&W chef slots, and a Women of Grin Table panel of eight 4/5 slots with one shared warm grade (sepia/saturation filter plus a peach multiply overlay) and an offset mosaic; two columns on mobile. No captions or names (none sourced); a [CONFIRM] staff-consent note.
- **Fixes from my own check:** hidden-width grid in “See all dishes” that stretched the page to 1448px (grid column `minmax(0,1fr)`); rating line stacking; mobile placeholder labels wrapping; Careers rows centred on mobile; inline text links now 44px tall. Verified: no horizontal overflow at 1440, 1024, 720, 390, 320; carousel keys and buttons; banquet widget hands date/guests/occasion to the enquiry dialog; no duplicate ids.
- **Tools:** `tools/prep_images.py` crops/optimises the owner photos into the slots once they are on the box (edit its `CROPS` first); `tools/shoot_v9.py`, `tools/shoot_v9_sections.py`, `tools/test_v9.py`.
- **CREDITS.md:** hero line now reads “permission confirmed by Jafer, 8 Dec 2026”; added the 20 dishes, review photos, team and women photos, the Times of India source and the unused toddler photo.
- **Known limit:** the dish, review and team photos were not on the box when this was built (searched at 11:50, 11:55 and 12:02). Slots auto-fill when the files appear. Until then the console logs one 404 per empty slot (the loader probes for the file); this stops once the photos are in.
