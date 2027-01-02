# Immigration in Finland — Podcast website

Website: https://hmoda-syyrfnda.github.io/immigrants-podcast/

Daily dialogue about immigration in Finland: politics, changing laws and daily life.
Arabic and English audio, Finnish written text only. Hosts: Pax and Alex.

This repository is the podcast website: a multi-page static site
(redesigned 26 Dec 2026).

## Pages

- `index.html` — Home: only the latest episode, how it works, subscribe.
  Earlier recordings are not on the home page; they live on `episodes.html`.
- `episodes.html` — Episodes & recordings: all recordings newest first,
  with search and a daily/weekly filter.
- `about.html` — About: purpose, hosts Pax & Alex, rhythm, languages,
  sources, and the quiet-day segment «ماذا يُقال عنّا؟».
- `contact.html` — Contact & subscribe: RSS feed, platform link
  https://linkbio.co/Immigrantsfi and email immigrants.in-finland@europe.com.
- `style.css` / `app.js` — shared design, language switcher
  (English default, Arabic RTL, Finnish text) and episode rendering.
  Strict language separation: the selected language is the only language
  shown — navigation, text, episode titles and audio players. English
  shows only English audio, Arabic only Arabic audio (RTL), and Finnish
  is written text only with no audio players.

## Adding a new episode (daily job)

Episode lists on the home and episodes pages render in the browser from
`episodes.json` (newest first), so no HTML editing is needed. For each new
episode:

1. Upload the MP3 files first (`episode-<n>-ar.mp3`, `episode-<n>-en.mp3`).
2. Prepend the new episode at the top of `episodes` in `episodes.json`.
3. Prepend it in `feed-ar.xml`, `feed-en.xml` and `feed-fi.xml`
   (Finnish text only, never a fake audio enclosure).
4. Prepend it to the episode list in this README.
5. `index.html` / `episodes.html` contain static fallback cards for the
   episodes known at redesign time; the browser replaces them with fresh
   `episodes.json` data, so updating the fallback is optional.
6. Preserve the Cloudflare Web Analytics beacon snippet in every page.

## Listen

- Website: https://hmoda-syyrfnda.github.io/immigrants-podcast/
- Podcast space: https://muse.ai/s/bwdkst-lhjr-fy-fnlnd-xdz6otxp9f5tv/YwvDxvndtzs62b4C-ClBRFkntlqaH9lSvgwVAyFWUg4

## RSS feeds

- English: https://hmoda-syyrfnda.github.io/immigrants-podcast/feed-en.xml
- Arabic: https://hmoda-syyrfnda.github.io/immigrants-podcast/feed-ar.xml
- Finnish (text only, no audio enclosure): https://hmoda-syyrfnda.github.io/immigrants-podcast/feed-fi.xml

Submit these feeds to podcast platforms such as Apple Podcasts and Spotify.

## Episodes

- Episode 27 (2 Jan 2027): `episode-27-en.mp3` (English, 4:29, 4327268 bytes),
  `episode-27-ar.mp3` (Arabic, 6:07, 5896292 bytes). Finnish version is written
  text only.
- Episode 26 (1 Jan 2027): `episode-26-en.mp3` (English, 4:49, 4658660 bytes),
  `episode-26-ar.mp3` (Arabic, 5:16, 5091812 bytes). Finnish version is written
  text only.
- Monthly summary, December 2026 (31 Dec 2026): `monthly-2026-12-31-en.mp3`
  (English, 8:12, 7897700 bytes), `monthly-2026-12-31-ar.mp3` (Arabic, 9:34,
  9215972 bytes). Finnish version is written text only.
- Episode 25 (31 Dec 2026): `episode-25-en.mp3` (English, 5:01, 4847588 bytes),
  `episode-25-ar.mp3` (Arabic, 6:07, 5903588 bytes). Finnish version is written
  text only.
- Episode 24 (30 Dec 2026): `episode-24-en.mp3` (English, 5:43, 5515748 bytes),
  `episode-24-ar.mp3` (Arabic, 6:56, 6681572 bytes). Finnish version is written
  text only.
- Episode 23 (29 Dec 2026): `episode-23-en.mp3` (English, 5:35, 5393252 bytes),
  `episode-23-ar.mp3` (Arabic, 6:19, 6092900 bytes). Finnish version is written
  text only.
- Episode 22 (28 Dec 2026): `episode-22-en.mp3` (English, 5:01, 4844900 bytes),
  `episode-22-ar.mp3` (Arabic, 5:55, 5716580 bytes). Finnish version is written
  text only.
- Weekly summary (27 Dec 2026): `weekly-2026-12-27-en.mp3` (English, 5:55, 5704292 bytes),
  `weekly-2026-12-27-ar.mp3` (Arabic, 7:44, 7453412 bytes). Finnish version is written
  text only.
- Episode 21 (27 Dec 2026): `episode-21-en.mp3` (English, 5:07, 4935908 bytes),
  `episode-21-ar.mp3` (Arabic, 6:03, 5829092 bytes). Finnish version is written
  text only.
- Episode 20 (26 Dec 2026): `episode-20-en.mp3` (English, 5:24, 5211620 bytes),
  `episode-20-ar.mp3` (Arabic, 6:08, 5909732 bytes). Finnish version is written
  text only.
- Episode 19 (25 Dec 2026): `episode-19-en.mp3` (English, 5:13, 5033060 bytes),
  `episode-19-ar.mp3` (Arabic, 5:47, 5583332 bytes). Finnish version is written
  text only.
- Episode 18 (24 Dec 2026): `episode-18-en.mp3` (English, 5:24, 5216228 bytes),
  `episode-18-ar.mp3` (Arabic, 5:57, 5735012 bytes). Finnish version is written
  text only.
- Episode 17 (23 Dec 2026): `episode-17-en.mp3` (English, 4:36, 4440548 bytes),
  `episode-17-ar.mp3` (Arabic, 6:44, 6489572 bytes). Finnish version is written
  text only.
- Episode 16 (22 Dec 2026): `episode-16-en.mp3` (English, 4:30, 4348772 bytes),
  `episode-16-ar.mp3` (Arabic, 5:36, 5397092 bytes). Finnish version is written
  text only.
- Episode 15 (21 Dec 2026): `episode-15-en.mp3` (English, 5:02, 4853348 bytes),
  `episode-15-ar.mp3` (Arabic, 5:31, 5325668 bytes). Finnish version is written
  text only.
- Weekly summary (20 Dec 2026): `weekly-2026-12-20-en.mp3` (English, 5:33, 5359460 bytes),
  `weekly-2026-12-20-ar.mp3` (Arabic, 7:45, 7474148 bytes). Finnish version is written
  text only.
- Episode 14 (20 Dec 2026): `episode-14-en.mp3` (English, 4:47, 4626020 bytes),
  `episode-14-ar.mp3` (Arabic, 5:56, 5717348 bytes). Finnish version is written
  text only.
- Episode 13 (19 Dec 2026): `episode-13-en.mp3` (English, 4:21, 4197860 bytes),
  `episode-13-ar.mp3` (Arabic, 5:12, 5024228 bytes). Finnish version is written
  text only.
- Episode 12 (18 Dec 2026): `episode-12-en.mp3` (English, 4:57, 4786148 bytes),
  `episode-12-ar.mp3` (Arabic, 5:42, 5504228 bytes). Finnish version is written
  text only.
- Episode 11 (17 Dec 2026): `episode-11-en.mp3` (English, 4:11, 4048100 bytes),
  `episode-11-ar.mp3` (Arabic, 7:14, 6973412 bytes). Finnish version is written
  text only. The MP3 files are uploaded separately.
- Episode 10 (16 Dec 2026): `episode-10-en.mp3` (English, 5:35, 5381732 bytes),
  `episode-10-ar.mp3` (Arabic, 6:18, 6082148 bytes). Finnish version is written
  text only. The MP3 files are uploaded separately.
- Episode 9 (15 Dec 2026): `episode-9-en.mp3` (English, 4:34, 4409060 bytes),
  `episode-9-ar.mp3` (Arabic, 5:35, 5385188 bytes). Finnish version is written
  text only. The MP3 files are uploaded separately.
- Episode 8 (14 Dec 2026): `episode-8-en.mp3` (English, 5:38, 5432574 bytes),
  `episode-8-ar.mp3` (Arabic, 6:50, 6580734 bytes). Finnish version is written
  text only. The MP3 files are uploaded separately.
- Weekly summary (13 Dec 2026): `weekly-2026-12-13-en.mp3` (English, 5:51, 5636094 bytes),
  `weekly-2026-12-13-ar.mp3` (Arabic, 7:22, 7087614 bytes). Finnish version is written
  text only. The MP3 files are uploaded separately.
- Episode 7 (13 Dec 2026): `episode-7-en.mp3` (English, 4:39, 4490622 bytes),
  `episode-7-ar.mp3` (Arabic, 6:07, 5900670 bytes). Finnish version is written
  text only. The MP3 files are uploaded separately; the feeds and website
  point to `episode-7-en.mp3` / `episode-7-ar.mp3`.
- Episode 6 (12 Dec 2026): `episode-6-en.mp3` (English, 4:52, 4696830 bytes),
  `episode-6-ar.mp3` (Arabic, 6:12, 5979774 bytes). Finnish version is written
  text only. The MP3 files are uploaded separately; the feeds and website
  point to `episode-6-en.mp3` / `episode-6-ar.mp3`.
- Episode 5 (11 Dec 2026): `episode-5-en.mp3` (English, 5:01, 4838142 bytes),
  `episode-5-ar.mp3` (Arabic, 6:31, 6276990 bytes). Finnish version is written
  text only. The MP3 files are uploaded separately; the feeds and website
  point to `episode-5-en.mp3` / `episode-5-ar.mp3`.
- Episode 4 (10 Dec 2026): `episode-4-en.mp3` (English, 4:32, 4384254 bytes),
  `episode-4-ar.mp3` (Arabic, 5:42, 5507070 bytes). Finnish version is written
  text only. The MP3 files are uploaded separately; the feeds and website
  point to `episode-4-en.mp3` / `episode-4-ar.mp3`.
- Episode 3 (9 Dec 2026): `episode-3-en.mp3` (English, 4:38, 4468734 bytes),
  `episode-3-ar.mp3` (Arabic, 6:16, 6039294 bytes). Finnish version is written
  text only. The MP3 files are uploaded separately; the feeds and website
  point to `episode-3-en.mp3` / `episode-3-ar.mp3`.
- Episode 2 (8 Dec 2026): `episode-2-en.mp3` (English, 4:27, 4299390 bytes),
  `episode-2-ar.mp3` (Arabic, 5:30, 5307774 bytes). Finnish version is written
  text only. The MP3 files are uploaded separately; the feeds and website
  point to `episode-2-en.mp3` / `episode-2-ar.mp3`.
- Episode 1 (7 Dec 2026): `episode-1-en.mp3` (English, 4:28, 4321662 bytes),
  `episode-1-ar.mp3` (Arabic, 6:38, 6391422 bytes). Finnish version is written
  text only, in the website and in `feed-fi.xml`.
- Episode 0: pilot dialogue, in the podcast space only.

## Rhythm

Daily episode about what happened yesterday. Weekly summary on Sundays.
Monthly summary on the last day of the month.

## Topics

Immigration and immigrants, politics in Finland, daily life, laws towards
immigrants and changing laws, and what is new and widely discussed about
immigrants.

## Sources

Migri (Finnish Immigration Service), Parliament of Finland, Government of
Finland, Ministry of the Interior, Yle.

## Contact

Links: https://linkbio.co/Immigrantsfi

Email: immigrants.in-finland@europe.com — contact
