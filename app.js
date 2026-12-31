"use strict";
/* Immigration in Finland podcast website.
   Strict language separation: the selected language is the only language
   shown (text, episode titles and audio players). Finnish is text only
   and renders no players. The home page shows only the latest episode;
   earlier recordings live on episodes.html.
   Episode lists render from episodes.json (newest first), so a new episode
   only needs: MP3 files + a new entry at the top of episodes.json + RSS
   feeds + README. No HTML editing is required. The cards already in the
   HTML are a static fallback that this script replaces with fresh data. */
const I18N = {
  en: {
    brandTitle: "Immigration in Finland", brandSub: "Daily podcast · Pax & Alex",
    navHome: "Home", navEpisodes: "Episodes",
    navAbout: "About", navContact: "Contact",
    titleHome: "Immigration in Finland — Podcast", titleEpisodes: "Episodes · Immigration in Finland",
    titleAbout: "About · Immigration in Finland", titleContact: "Contact & Subscribe · Immigration in Finland",
    heroTitle: "Immigration in Finland",
    heroText: "A daily dialogue about immigration in Finland: politics, changing laws and everyday life — what happened yesterday, what is new, and what is widely discussed. Arabic and English audio; Finnish as written text only.",
    heroListen: "▶ Latest episode", heroAll: "All episodes",
    latest: "Latest episode", latestSub: "Press play.",
    viewAll: "View all episodes →",
    howTitle: "How this podcast works",
    tile1t: "🎙️ Every day", tile1p: "A daily episode about the previous day, a weekly summary on Sundays, and a monthly summary on the last day of the month.",
    tile2t: "🌍 Three languages", tile2p: "Audio in Arabic and English. Finnish is written text only — there is no Finnish audio.",
    tile3t: "📰 Credible sources", tile3p: "Grounded in Migri, Parliament, the Government, the Ministry of the Interior and Yle. Proposals are named as proposals, not law.",
    subscribeTitle: "Subscribe", subscribeSub: "Follow the podcast with an RSS feed in your podcast app.",
    episodesTitle: "Episodes & recordings",
    episodesSub: "All recordings, newest first.",
    searchPh: "Search episodes… (title, number, date)",
    filterAll: "All recordings", filterDaily: "Daily episodes", filterWeekly: "Weekly summaries",
    showing: "recordings shown", noResults: "No recordings match your search.",
    daily: "Daily episode", weekly: "Weekly summary", monthly: "Monthly summary", pilot: "Pilot",
    listen: "🎧 Listen", download: "Download MP3",
    fiNote: "Written text only.", searchLabel: "Search episodes", filterLabel: "Filter recordings",
    aboutTitle: "About the podcast",
    aboutP1: "Immigration in Finland is a daily podcast dialogue between two hosts, Pax (main host) and Alex (co-host). Each episode looks at what happened the previous day on immigration in Finland: politics and laws towards immigrants, changing laws, what is new and widely discussed, and everyday life.",
    aboutRhythmT: "Rhythm",
    aboutRhythm: "A daily episode every morning about the previous day. A weekly summary on Sundays. A monthly summary on the last day of the month.",
    aboutLangT: "Languages",
    aboutLang: "Audio is published in Arabic and English. Finnish is published as written text only — there is no Finnish audio, and we never present a Finnish text as a recording.",
    aboutSourcesT: "Sources and approach",
    aboutSources: "Episodes are grounded in current, credible sources: Migri (the Finnish Immigration Service), the Parliament of Finland, the Government of Finland, the Ministry of the Interior and Yle. We distinguish proposals from law and reporting from interpretation, and we say plainly when a day is quiet instead of padding the episode.",
    aboutQuietT: "«What is said about us?»",
    aboutQuiet: "On quiet days with no significant new immigration news from the government, ministries, Parliament or Migri, the episode turns to the segment “What is said about us?” It looks at claims about immigrants that are widely discussed in public, summarises them fairly, fact-checks them against official sources and statistics, and closes with practical awareness: language learning, work, participation in society, and knowing your rights and duties.",
    aboutHostsT: "Hosts",
    aboutHosts: "Pax is the main host and Alex the co-host. Together they explain, question and connect the day's news to daily life in Finland.",
    contactTitle: "Contact & subscribe",
    contactSub: "Subscribe with RSS, listen on this website, or reach us through the link below.",
    feedEnT: "RSS feed", feedArT: "RSS feed", feedFiT: "RSS feed",
    feedEnP: "Audio episodes for your podcast app.",
    feedArP: "Audio episodes for your podcast app.",
    feedFiP: "Written text only — this feed has no audio enclosure.",
    copy: "Copy link", copied: "Copied ✓",
    contactT: "Contact",
    contactP: "For questions and feedback about the podcast, please use the platform link page:",
    siteT: "This website", contactWord: "Contact",
    footNote: "Arabic + English audio · Finnish written text only · Hosts: Pax & Alex"
  },
  ar: {
    brandTitle: "الهجرة في فنلندا", brandSub: "بودكاست يومي · باكس وأليكس",
    titleHome: "الهجرة في فنلندا — بودكاست", titleEpisodes: "التسجيلات · الهجرة في فنلندا",
    titleAbout: "من نحن · الهجرة في فنلندا", titleContact: "تواصل واشتراك · الهجرة في فنلندا",
    navHome: "الصفحة الرئيسية", navEpisodes: "تسجيلات البودكاست",
    navAbout: "من نحن", navContact: "تواصل واشتراك",
    heroTitle: "الهجرة في فنلندا",
    heroText: "حوار يومي عن الهجرة في فنلندا: السياسة والقوانين المتغيرة والحياة اليومية — ما حدث أمس، وما الجديد، وما يُناقش على نطاق واسع. صوت بالعربية والإنجليزية، ونص مكتوب بالفنلندية فقط.",
    heroListen: "▶ أحدث حلقة", heroAll: "كل الحلقات",
    latest: "أحدث حلقة", latestSub: "اضغط التشغيل.",
    viewAll: "عرض كل الحلقات ←",
    howTitle: "كيف يعمل هذا البودكاست",
    tile1t: "🎙️ كل يوم", tile1p: "حلقة يومية عن اليوم السابق، وملخص أسبوعي أيام الأحد، وملخص شهري في آخر يوم من الشهر.",
    tile2t: "🌍 ثلاث لغات", tile2p: "الصوت بالعربية والإنجليزية. الفنلندية نص مكتوب فقط — لا يوجد صوت فنلندي.",
    tile3t: "📰 مصادر موثوقة", tile3p: "مبني على ميغري والبرلمان والحكومة ووزارة الداخلية وYle. المقترحات تُسمّى مقترحات، لا قانوناً.",
    subscribeTitle: "اشترك", subscribeSub: "تابع البودكاست عبر خلاصة RSS في تطبيق البودكاست عندك.",
    episodesTitle: "الحلقات والتسجيلات",
    episodesSub: "كل التسجيلات، الأحدث أولاً.",
    searchPh: "ابحث في الحلقات… (العنوان، الرقم، التاريخ)",
    filterAll: "كل التسجيلات", filterDaily: "الحلقات اليومية", filterWeekly: "الملخصات الأسبوعية",
    showing: "تسجيلاً معروضاً", noResults: "لا تسجيلات تطابق بحثك.",
    daily: "حلقة يومية", weekly: "ملخص أسبوعي", monthly: "ملخص شهري", pilot: "تجريبية",
    listen: "🎧 استمع", download: "تنزيل MP3",
    fiNote: "نص مكتوب فقط.", searchLabel: "ابحث في الحلقات", filterLabel: "صفِّ التسجيلات",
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
    feedEnT: "خلاصة RSS", feedArT: "خلاصة RSS", feedFiT: "خلاصة RSS",
    feedEnP: "حلقات صوتية لتطبيق البودكاست عندك.",
    feedArP: "حلقات صوتية لتطبيق البودكاست عندك.",
    feedFiP: "نص مكتوب فقط — هذه الخلاصة بلا ملف صوتي.",
    copy: "نسخ الرابط", copied: "تم النسخ ✓",
    contactT: "التواصل",
    contactP: "للأسئلة والملاحظات عن البودكاست، استخدم صفحة روابط المنصة:",
    siteT: "هذا الموقع", contactWord: "تواصل",
    footNote: "صوت بالعربية والإنجليزية · نص مكتوب بالفنلندية فقط · المقدّمان: باكس وأليكس"
  },
  fi: {
    brandTitle: "Maahanmuutto Suomessa", brandSub: "Päivittäinen podcast · Pax & Alex",
    navHome: "Etusivu", navEpisodes: "Jaksot",
    navAbout: "Tietoa", navContact: "Yhteys",
    titleHome: "Maahanmuutto Suomessa — Podcast", titleEpisodes: "Jaksot · Maahanmuutto Suomessa",
    titleAbout: "Tietoa · Maahanmuutto Suomessa", titleContact: "Yhteys ja tilaus · Maahanmuutto Suomessa",
    heroTitle: "Maahanmuutto Suomessa",
    heroText: "Päivittäinen dialogi maahanmuutosta Suomessa: politiikka, muuttuvat lait ja arki — mitä eilen tapahtui, mikä on uutta ja mistä keskustellaan laajasti. Ääni arabiaksi ja englanniksi; suomeksi vain kirjoitettu teksti.",
    heroListen: "▶ Uusin jakso", heroAll: "Kaikki jaksot",
    latest: "Uusin jakso", latestSub: "Uusin jakso. Suomenkielinen versio on kirjoitettua tekstiä.",
    viewAll: "Katso kaikki jaksot →",
    howTitle: "Näin podcast toimii",
    tile1t: "🎙️ Joka päivä", tile1p: "Päivittäinen jakso edellisestä päivästä, viikkokatsaus sunnuntaisin ja kuukausikatsaus kuukauden viimeisenä päivänä.",
    tile2t: "🌍 Kolme kieltä", tile2p: "Ääni arabiaksi ja englanniksi. Suomi on vain kirjoitettua tekstiä — suomenkielistä ääntä ei ole.",
    tile3t: "📰 Luotettavat lähteet", tile3p: "Perustuu Migriin, eduskuntaan, hallitukseen, sisäministeriöön ja Yleen. Ehdotukset nimetään ehdotuksiksi, ei laiksi.",
    subscribeTitle: "Tilaa", subscribeSub: "Seuraa podcastia RSS-syötteellä podcast-sovelluksessasi.",
    episodesTitle: "Jaksot ja tallenteet",
    episodesSub: "Kaikki tallenteet, uusin ensin. Suomenkielinen versio on kirjoitettua tekstiä.",
    searchPh: "Hae jaksoja… (otsikko, numero, päivämäärä)",
    filterAll: "Kaikki tallenteet", filterDaily: "Päivittäiset jaksot", filterWeekly: "Viikkokatsaukset",
    showing: "tallennetta näkyvissä", noResults: "Hakua vastaavia tallenteita ei löytynyt.",
    daily: "Päivittäinen jakso", weekly: "Viikkokatsaus", monthly: "Kuukausikatsaus", pilot: "Pilotti",
    listen: "🎧 Kuuntele", download: "Lataa MP3",
    fiNote: "Vain kirjoitettu teksti, ei suomenkielistä ääntä.", searchLabel: "Hae jaksoja", filterLabel: "Suodata tallenteet",
    aboutTitle: "Tietoa podcastista",
    aboutP1: "Maahanmuutto Suomessa on päivittäinen podcast-dialogi kahden juontajan, Paxin (pääjuontaja) ja Alexin (kanssajuontaja), välillä. Jokainen jakso käsittelee edellisen päivän maahanmuuttoasioita Suomessa: politiikkaa ja maahanmuuttajia koskevia lakeja, muuttuvia lakeja, uusia ja laajasti keskusteltuja aiheita sekä arkea.",
    aboutRhythmT: "Rytmi",
    aboutRhythm: "Päivittäinen jakso joka aamu edellisestä päivästä. Viikkokatsaus sunnuntaisin. Kuukausikatsaus kuukauden viimeisenä päivänä.",
    aboutLangT: "Kielet",
    aboutLang: "Ääni julkaistaan arabiaksi ja englanniksi. Suomi julkaistaan vain kirjoitettuna tekstinä — suomenkielistä ääntä ei ole, emmekä koskaan esitä suomenkielistä tekstiä tallenteena.",
    aboutSourcesT: "Lähteet ja lähestymistapa",
    aboutSources: "Jaksot perustuvat ajankohtaisiin, luotettaviin lähteisiin: Migriin (Maahanmuuttovirasto), Suomen eduskuntaan, Suomen hallitukseen, sisäministeriöön ja Yleen. Erotamme ehdotukset laista ja uutisoinnin tulkinnasta, ja sanomme selvästi, kun päivä on hiljainen, sen sijaan että täyttäisimme jaksoa.",
    aboutQuietT: "«Mitä meistä sanotaan?»",
    aboutQuiet: "Hiljaisina päivinä, jolloin hallitukselta, ministeriöiltä, eduskunnalta tai Migriltä ei ole merkittäviä uusia maahanmuuttouutisia, jakson aiheena on osio ”Mitä meistä sanotaan?”. Siinä tarkastellaan julkisuudessa laajasti keskusteltuja väitteitä maahanmuuttajista, tiivistetään ne reilusti, tarkistetaan ne virallisten lähteiden ja tilastojen avulla ja päätetään käytännön tietoisuuteen: kielen oppimiseen, työhön, yhteiskuntaan osallistumiseen sekä oikeuksien ja velvollisuuksien tuntemiseen.",
    aboutHostsT: "Juontajat",
    aboutHosts: "Pax on pääjuontaja ja Alex kanssajuontaja. Yhdessä he selittävät, kysyvät ja yhdistävät päivän uutiset arkeen Suomessa.",
    contactTitle: "Yhteys ja tilaus",
    contactSub: "Tilaa RSS-syötteellä, kuuntele tällä sivustolla tai ota yhteyttä alla olevan linkin kautta.",
    feedEnT: "RSS-syöte", feedArT: "RSS-syöte", feedFiT: "RSS-syöte (vain teksti)",
    feedEnP: "Äänijaksot podcast-sovellukseesi.",
    feedArP: "Äänijaksot podcast-sovellukseesi.",
    feedFiP: "Vain kirjoitettua tekstiä — tässä syötteessä ei ole äänitiedostoa.",
    copy: "Kopioi linkki", copied: "Kopioitu ✓",
    contactT: "Yhteys",
    contactP: "Kysymyksissä ja palautteessa podcastista käytä alustan linkkisivua:",
    siteT: "Tämä sivusto", contactWord: "Yhteys",
    footNote: "Ääni arabiaksi ja englanniksi · suomeksi vain kirjoitettu teksti · Juontajat: Pax & Alex"
  }
};
let LANG = localStorage.getItem("podcast-lang") || "en";
if (!I18N[LANG]) LANG = "en";
let EPISODES = null;
const t = k => (I18N[LANG] && I18N[LANG][k]) || I18N.en[k] || k;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dur = s => s ? Math.floor(s/60) + ":" + String(s%60).padStart(2,"0") : "";
const kindOf = e => e.kind === "monthly" || String(e.number).startsWith("monthly") ? "monthly"
  : e.kind === "weekly" || String(e.number).startsWith("weekly") ? "weekly"
  : (e.status === "pilot" ? "pilot" : "daily");

function card(e) {
  const kind = kindOf(e);
  const title = e["title_" + LANG] || (t(kind) + " " + e.number);
  const audio = LANG === "fi" ? null : e["audio_" + LANG];
  const secs = LANG === "fi" ? null : e["audio_" + LANG + "_seconds"];
  const player = audio
    ? `<div class="players"><div class="player"><label>${esc(t("listen"))}${secs ? " · " + dur(secs) : ""}</label>` +
      `<audio controls preload="none" src="${esc(audio)}"></audio>` +
      `<a class="dl" href="${esc(audio)}">${esc(t("download"))}</a></div></div>`
    : "";
  const note = LANG === "fi" ? `<p class="finote">${esc(t("fiNote"))}</p>` : "";
  return `<article class="card episode" data-kind="${kind}">
    <div class="meta"><span class="badge${kind === "weekly" || kind === "monthly" ? " weekly" : ""}">${esc(t(kind))}</span>` +
    (e.date ? `<time datetime="${esc(e.date)}">${esc(e.date)}</time>` : "") + `</div>
    <h3>${esc(title)}</h3>${player}${note}</article>`;
}

function renderEpisodes() {
  if (!EPISODES) return;
  const published = EPISODES.filter(e => e.status === "published");
  document.querySelectorAll("[data-episodes]").forEach(box => {
    const mode = box.dataset.episodes;
    if (mode === "latest") box.innerHTML = published.slice(0, 1).map(card).join("");
    else if (mode === "all") {
      const q = (document.getElementById("search")?.value || "").trim().toLowerCase();
      const f = document.getElementById("filter")?.value || "all";
      const list = published.filter(e =>
        (f === "all" || kindOf(e) === f) &&
        (!q || [e["title_" + LANG] || "", e.number, e.date].join(" ").toLowerCase().includes(q)));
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
  document.querySelectorAll("[data-feed]").forEach(el => { el.hidden = el.dataset.feed !== LANG; });
  document.querySelectorAll("[data-rss-link]").forEach(a => {
    a.href = "feed-" + LANG + ".xml";
    a.textContent = LANG === "fi" ? "RSS (vain teksti)" : "RSS";
  });
  const page = document.body.dataset.page;
  if (page) document.title = t("title" + page[0].toUpperCase() + page.slice(1));
  document.getElementById("search")?.setAttribute("aria-label", t("searchLabel"));
  document.getElementById("filter")?.setAttribute("aria-label", t("filterLabel"));
  /* Static fallback cards are English-only; keep them hidden until fresh
     data renders in the selected language. */
  document.querySelectorAll("[data-episodes]").forEach(box => {
    box.style.visibility = (!EPISODES && LANG !== "en") ? "hidden" : "";
  });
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
  .then(d => { EPISODES = d.episodes || []; applyLang(LANG); })
  .catch(() => { /* static fallback cards stay visible */ });
