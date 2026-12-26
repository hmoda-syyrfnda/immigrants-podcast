"use strict";
/* Immigration in Finland podcast website.
   Episode lists render from episodes.json (newest first), so a new episode
   only needs: MP3 files + a new entry at the top of episodes.json + RSS
   feeds + README. No HTML editing is required. The cards already in the
   HTML are a static fallback that this script replaces with fresh data. */
const I18N = {
  en: {
    brandSub: "Daily podcast · Pax & Alex",
    navHome: "Etusivu · Home", navEpisodes: "Jaksot · Episodes",
    navAbout: "Tietoa · About", navContact: "Yhteys · Contact",
    heroTitle: "Immigration in Finland",
    heroText: "A daily dialogue about immigration in Finland: politics, changing laws and everyday life — what happened yesterday, what is new, and what is widely discussed. Arabic and English audio; Finnish as written text only.",
    heroListen: "▶ Latest episode", heroAll: "All episodes",
    latest: "Latest episode", latestSub: "Newest first. Press play in Arabic or English.",
    recent: "Recent episodes", recentSub: "The latest recordings. The full archive is on the Episodes page.",
    viewAll: "View all episodes →",
    howTitle: "How this podcast works",
    tile1t: "🎙️ Every day", tile1p: "A daily episode about the previous day, a weekly summary on Sundays, and a monthly summary on the last day of the month.",
    tile2t: "🌍 Three languages", tile2p: "Audio in Arabic and English. Finnish is written text only — there is no Finnish audio.",
    tile3t: "📰 Credible sources", tile3p: "Grounded in Migri, Parliament, the Government, the Ministry of the Interior and Yle. Proposals are named as proposals, not law.",
    subscribeTitle: "Subscribe", subscribeSub: "Follow the podcast with an RSS feed in your podcast app.",
    episodesTitle: "Episodes & recordings",
    episodesSub: "All recordings, newest first. Every episode has Arabic and English audio; Finnish is written text only.",
    searchPh: "Search episodes… (title, number, date)",
    filterAll: "All recordings", filterDaily: "Daily episodes", filterWeekly: "Weekly summaries",
    showing: "recordings shown", noResults: "No recordings match your search.",
    daily: "Daily episode", weekly: "Weekly summary", pilot: "Pilot",
    listenAr: "🎧 Listen in Arabic", listenEn: "🎧 Listen in English", download: "Download MP3",
    fiNote: "Suomeksi: vain kirjoitettu teksti, ei suomenkielistä ääntä. · Finnish: written text only, no Finnish audio.",
    aboutTitle: "About the podcast",
    aboutP1: "Immigration in Finland is a daily podcast dialogue between two hosts, Pax (main host) and Alex (co-host). Each episode looks at what happened the previous day on immigration in Finland: politics and laws towards immigrants, changing laws, what is new and widely discussed, and everyday life.",
    aboutRhythmT: "Rhythm",
    aboutRhythm: "A daily episode every morning about the previous day. A weekly summary on Sundays. A monthly summary on the last day of the month.",
    aboutLangT: "Languages",
    aboutLang: "Audio is published in Arabic and English. Finnish is published as written text only — there is no Finnish audio, and we never present a Finnish text as a recording.",
    aboutSourcesT: "Sources and approach",
    aboutSources: "Episodes are grounded in current, credible sources: Migri (the Finnish Immigration Service), the Parliament of Finland, the Government of Finland, the Ministry of the Interior and Yle. We distinguish proposals from law and reporting from interpretation, and we say plainly when a day is quiet instead of padding the episode.",
    aboutQuietT: "«What is said about us?»",
    aboutQuiet: "On quiet days with no significant new immigration news from the government, ministries, Parliament or Migri, the episode turns to the segment «ماذا يُقال عنّا؟» — “What is said about us?” It looks at claims about immigrants that are widely discussed in public, summarises them fairly, fact-checks them against official sources and statistics, and closes with practical awareness: language learning, work, participation in society, and knowing your rights and duties.",
    aboutHostsT: "Hosts",
    aboutHosts: "Pax is the main host and Alex the co-host. Together they explain, question and connect the day's news to daily life in Finland.",
    contactTitle: "Contact & subscribe",
    contactSub: "Subscribe with RSS, listen on this website, or reach us through the link below.",
    feedEnT: "English RSS feed", feedArT: "Arabic RSS feed", feedFiT: "Finnish RSS feed (text only)",
    feedEnP: "English audio episodes for your podcast app.",
    feedArP: "Arabic audio episodes for your podcast app.",
    feedFiP: "Finnish written text only — this feed has no audio enclosure.",
    copy: "Copy link", copied: "Copied ✓",
    contactT: "Contact",
    contactP: "For questions and feedback about the podcast, please use Mohammad Saad's link page:",
    siteT: "This website",
    siteP: "GitHub Pages (main): https://hmoda-syyrfnda.github.io/immigrants-podcast/ · Mirror: https://immigrants-podcast.hmoda82709.workers.dev/",
    footNote: "Arabic + English audio · Finnish written text only · Hosts: Pax & Alex"
  },
  ar: {
    brandSub: "بودكاست يومي · باكس وأليكس",
    navHome: "الصفحة الرئيسية", navEpisodes: "تسجيلات البودكاست",
    navAbout: "من نحن", navContact: "تواصل واشتراك",
    heroTitle: "الهجرة في فنلندا",
    heroText: "حوار يومي عن الهجرة في فنلندا: السياسة والقوانين المتغيرة والحياة اليومية — ما حدث أمس، وما الجديد، وما يُناقش على نطاق واسع. صوت بالعربية والإنجليزية، ونص مكتوب بالفنلندية فقط.",
    heroListen: "▶ أحدث حلقة", heroAll: "كل الحلقات",
    latest: "أحدث حلقة", latestSub: "الأحدث أولاً. اضغط التشغيل بالعربية أو الإنجليزية.",
    recent: "حلقات حديثة", recentSub: "أحدث التسجيلات. الأرشيف الكامل في صفحة التسجيلات.",
    viewAll: "عرض كل الحلقات ←",
    howTitle: "كيف يعمل هذا البودكاست",
    tile1t: "🎙️ كل يوم", tile1p: "حلقة يومية عن اليوم السابق، وملخص أسبوعي أيام الأحد، وملخص شهري في آخر يوم من الشهر.",
    tile2t: "🌍 ثلاث لغات", tile2p: "الصوت بالعربية والإنجليزية. الفنلندية نص مكتوب فقط — لا يوجد صوت فنلندي.",
    tile3t: "📰 مصادر موثوقة", tile3p: "مبني على ميغري والبرلمان والحكومة ووزارة الداخلية وYle. المقترحات تُسمّى مقترحات، لا قانوناً.",
    subscribeTitle: "اشترك", subscribeSub: "تابع البودكاست عبر خلاصة RSS في تطبيق البودكاست عندك.",
    episodesTitle: "الحلقات والتسجيلات",
    episodesSub: "كل التسجيلات، الأحدث أولاً. لكل حلقة صوت بالعربية والإنجليزية؛ الفنلندية نص مكتوب فقط.",
    searchPh: "ابحث في الحلقات… (العنوان، الرقم، التاريخ)",
    filterAll: "كل التسجيلات", filterDaily: "الحلقات اليومية", filterWeekly: "الملخصات الأسبوعية",
    showing: "تسجيلاً معروضاً", noResults: "لا تسجيلات تطابق بحثك.",
    daily: "حلقة يومية", weekly: "ملخص أسبوعي", pilot: "تجريبية",
    listenAr: "🎧 استمع بالعربية", listenEn: "🎧 استمع بالإنجليزية", download: "تنزيل MP3",
    fiNote: "Suomeksi: vain kirjoitettu teksti, ei suomenkielistä ääntä. · بالفنلندية: نص مكتوب فقط، بلا صوت فنلندي.",
    aboutTitle: "من نحن",
    aboutP1: "«الهجرة في فنلندا» بودكاست حواري يومي بين مقدّمين: باكس (المقدّم الرئيسي) وأليكس (المقدّم المشارك). تنظر كل حلقة في ما حدث في اليوم السابق بشأن الهجرة في فنلندا: السياسة والقوانين تجاه المهاجرين، والقوانين المتغيرة، وما الجديد والمُناقش على نطاق واسع، والحياة اليومية.",
    aboutRhythmT: "الإيقاع",
    aboutRhythm: "حلقة يومية كل صباح عن اليوم السابق. ملخص أسبوعي أيام الأحد. ملخص شهري في آخر يوم من الشهر.",
    aboutLangT: "اللغات",
    aboutLang: "يُنشر الصوت بالعربية والإنجليزية. وتُنشر الفنلندية نصاً مكتوباً فقط — لا يوجد صوت فنلندي، ولا نقدّم النص الفنلندي أبداً على أنه تسجيل.",
    aboutSourcesT: "المصادر والمنهج",
    aboutSources: "تستند الحلقات إلى مصادر حالية موثوقة: ميغري (دائرة الهجرة الفنلندية) وبرلمان فنلندا وحكومة فنلندا ووزارة الداخلية وYle. نميّز المقترحات عن القانون والتقارير عن التفسير، ونقول بوضوح عندما يكون اليوم هادئاً بدل حشو الحلقة.",
    aboutQuietT: "«ماذا يُقال عنّا؟»",
    aboutQuiet: "في الأيام الهادئة التي لا أخبار هجرة جديدة مهمة فيها من الحكومة أو الوزارات أو البرلمان أو ميغري، تتحول الحلقة إلى فقرة «ماذا يُقال عنّا؟». تنظر في الادعاءات عن المهاجرين المُناقشة على نطاق واسع علناً، وتلخّصها بإنصاف، وتتحقق منها مقابل المصادر الرسمية والإحصاءات، وتختم بتوعية عملية: تعلّم اللغة والعمل والمشاركة في المجتمع ومعرفة الحقوق والواجبات.",
    aboutHostsT: "المقدّمان",
    aboutHosts: "باكس هو المقدّم الرئيسي وأليكس المقدّم المشارك. معاً يشرحان ويسألان ويربطان أخبار اليوم بالحياة اليومية في فنلندا.",
    contactTitle: "تواصل واشتراك",
    contactSub: "اشترك عبر RSS، أو استمع في هذا الموقع، أو تواصل معنا عبر الرابط أدناه.",
    feedEnT: "خلاصة RSS بالإنجليزية", feedArT: "خلاصة RSS بالعربية", feedFiT: "خلاصة RSS بالفنلندية (نص فقط)",
    feedEnP: "حلقات صوتية بالإنجليزية لتطبيق البودكاست عندك.",
    feedArP: "حلقات صوتية بالعربية لتطبيق البودكاست عندك.",
    feedFiP: "نص فنلندي مكتوب فقط — هذه الخلاصة بلا ملف صوتي.",
    copy: "نسخ الرابط", copied: "تم النسخ ✓",
    contactT: "التواصل",
    contactP: "للأسئلة والملاحظات عن البودكاست، استخدم صفحة روابط محمد سعد:",
    siteT: "هذا الموقع",
    siteP: "GitHub Pages (الرئيسي): https://hmoda-syyrfnda.github.io/immigrants-podcast/ · المرآة: https://immigrants-podcast.hmoda82709.workers.dev/",
    footNote: "صوت بالعربية والإنجليزية · نص مكتوب بالفنلندية فقط · المقدّمان: باكس وأليكس"
  },
  fi: {
    brandSub: "Päivittäinen podcast · Pax & Alex",
    navHome: "Etusivu · Home", navEpisodes: "Jaksot · Episodes",
    navAbout: "Tietoa · About", navContact: "Yhteys · Contact",
    heroTitle: "Maahanmuutto Suomessa",
    heroText: "Päivittäinen dialogi maahanmuutosta Suomessa: politiikka, muuttuvat lait ja arki — mitä eilen tapahtui, mikä on uutta ja mistä keskustellaan laajasti. Ääni arabiaksi ja englanniksi; suomeksi vain kirjoitettu teksti.",
    heroListen: "▶ Uusin jakso", heroAll: "Kaikki jaksot",
    latest: "Uusin jakso", latestSub: "Uusin ensin. Kuuntele arabiaksi tai englanniksi.",
    recent: "Viimeisimmät jaksot", recentSub: "Uusimmat tallenteet. Koko arkisto on Jaksot-sivulla.",
    viewAll: "Katso kaikki jaksot →",
    howTitle: "Näin podcast toimii",
    tile1t: "🎙️ Joka päivä", tile1p: "Päivittäinen jakso edellisestä päivästä, viikkokatsaus sunnuntaisin ja kuukausikatsaus kuukauden viimeisenä päivänä.",
    tile2t: "🌍 Kolme kieltä", tile2p: "Ääni arabiaksi ja englanniksi. Suomi on vain kirjoitettua tekstiä — suomenkielistä ääntä ei ole.",
    tile3t: "📰 Luotettavat lähteet", tile3p: "Perustuu Migriin, eduskuntaan, hallitukseen, sisäministeriöön ja Yleen. Ehdotukset nimetään ehdotuksiksi, ei laiksi.",
    subscribeTitle: "Tilaa", subscribeSub: "Seuraa podcastia RSS-syötteellä podcast-sovelluksessasi.",
    episodesTitle: "Jaksot ja tallenteet",
    episodesSub: "Kaikki tallenteet, uusin ensin. Jokaisessa jaksossa on arabian- ja englanninkielinen ääni; suomi on vain kirjoitettua tekstiä.",
    searchPh: "Hae jaksoja… (otsikko, numero, päivämäärä)",
    filterAll: "Kaikki tallenteet", filterDaily: "Päivittäiset jaksot", filterWeekly: "Viikkokatsaukset",
    showing: "tallennetta näkyvissä", noResults: "Hakua vastaavia tallenteita ei löytynyt.",
    daily: "Päivittäinen jakso", weekly: "Viikkokatsaus", pilot: "Pilotti",
    listenAr: "🎧 Kuuntele arabiaksi", listenEn: "🎧 Kuuntele englanniksi", download: "Lataa MP3",
    fiNote: "Suomeksi: vain kirjoitettu teksti, ei suomenkielistä ääntä.",
    aboutTitle: "Tietoa podcastista",
    aboutP1: "Maahanmuutto Suomessa on päivittäinen podcast-dialogi kahden juontajan, Paxin (pääjuontaja) ja Alexin (kanssajuontaja), välillä. Jokainen jakso käsittelee edellisen päivän maahanmuuttoasioita Suomessa: politiikkaa ja maahanmuuttajia koskevia lakeja, muuttuvia lakeja, uusia ja laajasti keskusteltuja aiheita sekä arkea.",
    aboutRhythmT: "Rytmi",
    aboutRhythm: "Päivittäinen jakso joka aamu edellisestä päivästä. Viikkokatsaus sunnuntaisin. Kuukausikatsaus kuukauden viimeisenä päivänä.",
    aboutLangT: "Kielet",
    aboutLang: "Ääni julkaistaan arabiaksi ja englanniksi. Suomi julkaistaan vain kirjoitettuna tekstinä — suomenkielistä ääntä ei ole, emmekä koskaan esitä suomenkielistä tekstiä tallenteena.",
    aboutSourcesT: "Lähteet ja lähestymistapa",
    aboutSources: "Jaksot perustuvat ajankohtaisiin, luotettaviin lähteisiin: Migriin (Maahanmuuttovirasto), Suomen eduskuntaan, Suomen hallitukseen, sisäministeriöön ja Yleen. Erotamme ehdotukset laista ja uutisoinnin tulkinnasta, ja sanomme selvästi, kun päivä on hiljainen, sen sijaan että täyttäisimme jaksoa.",
    aboutQuietT: "«Mitä meistä sanotaan?»",
    aboutQuiet: "Hiljaisina päivinä, jolloin hallitukselta, ministeriöiltä, eduskunnalta tai Migriltä ei ole merkittäviä uusia maahanmuuttouutisia, jakson aiheena on osio «ماذا يُقال عنّا؟» — ”Mitä meistä sanotaan?”. Siinä tarkastellaan julkisuudessa laajasti keskusteltuja väitteitä maahanmuuttajista, tiivistetään ne reilusti, tarkistetaan ne virallisten lähteiden ja tilastojen avulla ja päätetään käytännön tietoisuuteen: kielen oppimiseen, työhön, yhteiskuntaan osallistumiseen sekä oikeuksien ja velvollisuuksien tuntemiseen.",
    aboutHostsT: "Juontajat",
    aboutHosts: "Pax on pääjuontaja ja Alex kanssajuontaja. Yhdessä he selittävät, kysyvät ja yhdistävät päivän uutiset arkeen Suomessa.",
    contactTitle: "Yhteys ja tilaus",
    contactSub: "Tilaa RSS-syötteellä, kuuntele tällä sivustolla tai ota yhteyttä alla olevan linkin kautta.",
    feedEnT: "Englanninkielinen RSS-syöte", feedArT: "Arabiankielinen RSS-syöte", feedFiT: "Suomenkielinen RSS-syöte (vain teksti)",
    feedEnP: "Englanninkieliset äänijaksot podcast-sovellukseesi.",
    feedArP: "Arabiankieliset äänijaksot podcast-sovellukseesi.",
    feedFiP: "Vain suomenkielistä kirjoitettua tekstiä — tässä syötteessä ei ole äänitiedostoa.",
    copy: "Kopioi linkki", copied: "Kopioitu ✓",
    contactT: "Yhteys",
    contactP: "Kysymyksissä ja palautteessa podcastista käytä Mohammad Saadin linkkisivua:",
    siteT: "Tämä sivusto",
    siteP: "GitHub Pages (pääsivusto): https://hmoda-syyrfnda.github.io/immigrants-podcast/ · Peili: https://immigrants-podcast.hmoda82709.workers.dev/",
    footNote: "Ääni arabiaksi ja englanniksi · suomeksi vain kirjoitettu teksti · Juontajat: Pax & Alex"
  }
};
let LANG = localStorage.getItem("podcast-lang") || "en";
if (!I18N[LANG]) LANG = "en";
let EPISODES = null;
const t = k => (I18N[LANG] && I18N[LANG][k]) || I18N.en[k] || k;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dur = s => s ? Math.floor(s/60) + ":" + String(s%60).padStart(2,"0") : "";
const kindOf = e => e.kind === "weekly" || String(e.number).startsWith("weekly") ? "weekly"
  : (e.status === "pilot" ? "pilot" : "daily");

function card(e) {
  const title = e["title_" + LANG] || e.title_en || "";
  const kind = kindOf(e);
  const players = [];
  if (e.audio_ar) players.push(
    `<div class="player"><label>${esc(t("listenAr"))}${e.audio_ar_seconds ? " · " + dur(e.audio_ar_seconds) : ""}</label>` +
    `<audio controls preload="none" src="${esc(e.audio_ar)}"></audio>` +
    `<a class="dl" href="${esc(e.audio_ar)}">${esc(t("download"))}</a></div>`);
  if (e.audio_en) players.push(
    `<div class="player"><label>${esc(t("listenEn"))}${e.audio_en_seconds ? " · " + dur(e.audio_en_seconds) : ""}</label>` +
    `<audio controls preload="none" src="${esc(e.audio_en)}"></audio>` +
    `<a class="dl" href="${esc(e.audio_en)}">${esc(t("download"))}</a></div>`);
  return `<article class="card episode" data-kind="${kind}">
    <div class="meta"><span class="badge${kind === "weekly" ? " weekly" : ""}">${esc(t(kind))}</span>` +
    (e.date ? `<time datetime="${esc(e.date)}">${esc(e.date)}</time>` : "") + `</div>
    <h3>${esc(title)}</h3>
    ${players.length ? `<div class="players">${players.join("")}</div>` : ""}
    <p class="finote">${esc(t("fiNote"))}</p></article>`;
}

function renderEpisodes() {
  if (!EPISODES) return;
  const published = EPISODES.filter(e => e.status === "published");
  document.querySelectorAll("[data-episodes]").forEach(box => {
    const mode = box.dataset.episodes;
    if (mode === "latest") box.innerHTML = published.slice(0, 1).map(card).join("");
    else if (mode === "recent") box.innerHTML = published.slice(1, 5).map(card).join("");
    else if (mode === "all") {
      const q = (document.getElementById("search")?.value || "").trim().toLowerCase();
      const f = document.getElementById("filter")?.value || "all";
      const list = published.filter(e =>
        (f === "all" || kindOf(e) === f) &&
        (!q || [e.title_en, e.title_ar, e.title_fi, e.number, e.date].join(" ").toLowerCase().includes(q)));
      box.innerHTML = list.length ? list.map(card).join("") : `<p class="count">${esc(t("noResults"))}</p>`;
      const c = document.getElementById("count");
      if (c) c.textContent = list.length + " / " + published.length + " " + t("showing");
    }
  });
}

function applyLang(lang) {
  LANG = I18N[lang] ? lang : "en";
  localStorage.setItem("podcast-lang", LANG);
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll(".langs button").forEach(b =>
    b.setAttribute("aria-pressed", b.dataset.lang === LANG ? "true" : "false"));
  renderEpisodes();
}

document.querySelectorAll(".langs button").forEach(b =>
  b.addEventListener("click", () => applyLang(b.dataset.lang)));
document.getElementById("search")?.addEventListener("input", renderEpisodes);
document.getElementById("filter")?.addEventListener("change", renderEpisodes);
document.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = t("copied"); }
  catch { b.textContent = b.dataset.copy; }
}));
applyLang(LANG);
fetch("episodes.json", { cache: "no-cache" })
  .then(r => r.ok ? r.json() : Promise.reject(r.status))
  .then(d => { EPISODES = d.episodes || []; renderEpisodes(); })
  .catch(() => { /* static fallback cards stay visible */ });
