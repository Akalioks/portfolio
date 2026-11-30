/* =====================================================================
   ЭСТОНСКАЯ ВЕРСИЯ САЙТА (адрес /et/, цены в евро).
   Здесь только то, что отличается от config.js. Всё, чего здесь нет
   (ссылки, стек, демо, фото), берётся из config.js.
   Списки (услуги, пакеты, FAQ, шаги) заменяются целиком.
   Проекты сопоставляются по id: указывайте только переведённые поля.
   Услуги и пакеты здесь начинаются с сайтов и AI: эстоноязычный бизнес
   пользуется Telegram реже, чем русскоязычный.
   После правок запустите:  node build.js
   ===================================================================== */

window.SITE_TRANSLATION = {
  role: "Veebilehtede ja Telegrami bottide arendaja",
  roleLine: "Veebilehtede ja Telegrami bottide arendaja Eestis",
  headline: "Kodulehed, AI-klienditugi ja Telegrami botid väikeettevõtetele",
  sub: "Kliendid broneerivad aja, esitavad tellimuse või saavad vastuse kohe, ka õhtul ja nädalavahetusel. Iga päring jõuab teie Telegrami või Google Sheetsi tabelisse, nii et ükski klient ei lähe kaotsi.",
  location: "Eesti (GMT+2)",
  languages: "Vene, inglise, eesti (algtase)",
  responseTime: "Vastan tavaliselt mõne tunni jooksul",
  description: "Aleks Kalikas, veebilehtede ja Telegrami bottide arendaja Eestis. Kodulehed väikeettevõtetele, AI-klienditugi eesti, vene ja inglise keeles, broneerimis- ja tellimisbotid. Kuus töötavat demot, kindlad hinnad eurodes.",

  ui: {
    language: "Keel",
    navServices: "Teenused", navWork: "Tööd", navAbout: "Minust", navPricing: "Hinnad", navContact: "Kontakt",
    hireMe: "Küsi pakkumist", toggleTheme: "Vaheta teemat", menu: "Menüü", close: "Sulge",
    available: "Võtan vastu uusi projekte",
    emailMe: "Kirjuta mulle", messageTelegram: "Kirjuta Telegramis", hireUpwork: "Telli Upworki kaudu", resume: "CV (PDF)",
    servicesEyebrow: "Teenused", servicesTitle: "Mida saan teie jaoks teha",
    workEyebrow: "Portfoolio", workTitle: "Kuus projekti, mida saate kohe proovida",
    workSub: "Kõik need töötavad päriselt. Avage projekt, et näha, millise probleemi see lahendab, mida see teeb ja selle koodi GitHubis.",
    filters: { all: "Kõik", bot: "Telegrami botid", miniapp: "Mini Appid", ai: "AI", web: "Veebilehed" },
    liveDemo: "Töötav demo", inDevelopment: "Arenduses",
    inDevelopmentNote: "See projekt on veel arenduses. Demo tuleb peagi.",
    viewCase: "Vaata lähemalt",
    caseProblem: "Probleem", caseSolution: "Lahendus", caseStack: "Tehnoloogiad", caseResult: "Tulemus",
    tryDemo: "Proovi demot", openSite: "Ava leht", watchVideo: "Vaata videot", sourceCode: "Lähtekood",
    mockBot: "bot", mockMiniApp: "mini app", mockCart: "Ostukorv · 2 toodet",
    aboutEyebrow: "Minust", aboutTitle: "Tere, mina olen Aleks",
    processEyebrow: "Kuidas ma töötan", processTitle: "Esimesest kirjast käivitamiseni",
    pricingEyebrow: "Hinnad", pricingTitle: "Alghinnad",
    pricingSub: "Iga projekt on erinev, seega on need alghinnad. Enne töö algust saate kirjaliku pakkumise kindla hinnaga.",
    popular: "Populaarseim", getQuote: "Küsi pakkumist",
    faqEyebrow: "KKK", faqTitle: "Korduma kippuvad küsimused",
    contactTitle: "Rääkige oma projektist",
    contactSub: "Paarist reast piisab: millega teie ettevõte tegeleb ja mida soovite automatiseerida. Vastan küsimuste või esialgse plaani ja hinnaga, tavaliselt samal päeval."
  },

  about: [
    "Olen arendaja Eestist. Teen kodulehti, Telegrami botte ja väikeseid veebirakendusi ettevõtetele, kes suhtlevad klientidega veebis ja sõnumirakendustes: ilusalongidele, e-poodidele ja kohalikele teenusepakkujatele.",
    "Kõik kuus allolevat projekti töötavad minu enda serveris koos Dockeri, HTTPS-i ja igapäevaste andmebaasi varukoopiatega ning neil on kokku ligi 100 automaattesti. Klientide projektid saavad sama seadistuse, mitte lihtsalt kausta koodiga.",
    "Enne kui midagi kirjutan, tahan aru saada, kuidas teie ettevõte igapäevaselt töötab. Alguses tuleb arvestada mõne küsimusega. See säästab hiljem palju ümbertegemist."
  ],
  facts: [
    { label: "Asukoht", value: "Eesti (GMT+2)" },
    { label: "Keeled", value: "Vene, inglise, eesti (algtase)" },
    { label: "Põhitehnoloogiad", value: "Python, aiogram, Next.js, TypeScript" },
    { label: "Majutus", value: "Docker, Caddy, Ubuntu VPS" }
  ],

  contacts: {
    emailSubject: "Projekti päring",
    upworkButton: false // местным клиентам кнопка «Telli Upworki kaudu» не нужна; ссылка на профиль остаётся
  },

  services: [
    { icon: "web",  title: "Kodulehed",              text: "Kiire üheleheline koduleht teie ettevõttele. Iga vormi kaudu saadetud päring jõuab otse teie Telegrami või Google Sheetsi tabelisse." },
    { icon: "ai",   title: "AI-klienditugi",         text: "Vestlusrobot, mis vastab teie hinnakirja, KKK ja tingimuste põhjal eesti, vene ja inglise keeles. Kui ta vastust ei tea, ütleb ta seda ausalt ja annab vestluse inimesele üle." },
    { icon: "bot",  title: "Telegrami botid",        text: "Botid broneeringuteks, tellimusteks, päringuvormideks, meeldetuletusteks ja teavitusteks. Halduspaneeli saate kasutada otse oma telefonist." },
    { icon: "app",  title: "Telegrami Mini Appid",   text: "Pood, kataloog või töölaud, mis avaneb otse Telegramis. Kliendid sirvivad tooteid, lisavad need ostukorvi ja maksavad kaardiga vestlusest lahkumata." }
  ],

  process: [
    { title: "Rääkige, mida vajate",        text: "Kirjutage e-posti või Telegrami teel või leppige kokku lühike videokõne. Esitan küsimusi, kuni saan aru, kuidas teie ettevõte töötab." },
    { title: "Saate kindla hinnaga pakkumise", text: "Saate kirjaliku plaani: mida lahendus teeb, kui kaua töö aega võtab ja palju see maksab. Hind muutub ainult siis, kui muutub töö maht." },
    { title: "Proovite juba arenduse ajal", text: "Iga paari päeva tagant saate demo, mida oma telefonis proovida. Nii saate tagasisidet anda kohe, mitte alles lõpus." },
    { title: "Käivitamine ja tugi",         text: "Panen lahenduse serverisse, seadistan varukoopiad ja HTTPS-i ning parandan 14 päeva jooksul pärast käivitamist kõik vead tasuta." }
  ],

  packages: [
    { name: "Koduleht",     price: "alates 350 €", features: ["Mobiilisõbralik disain", "Päringud jõuavad Telegrami", "SEO alused", "Majutuse seadistus hinna sees"] },
    { name: "Lihtne bot",   price: "alates 200 €", features: ["Menüü ja KKK", "Kontakt- või tellimisvorm", "Teavitused teile", "Majutuse seadistus hinna sees"] },
    { name: "Äribot",       price: "alates 500 €", features: ["Broneeringud või tellimused", "Andmebaas ja halduspaneel", "Kaardimaksed", "Meeldetuletused ja teavitused"], featured: true },
    { name: "AI-assistent", price: "alates 700 €", features: ["Vastab teie dokumentide põhjal", "Annab vestluse inimesele üle", "Eesti, vene ja inglise keel", "Kasutuspiirangud ja statistika"] }
  ],

  faq: [
    { q: "Kuidas me suhtleme?", a: "Nii, nagu teile sobib: e-posti, Telegrami või videokõne teel. Asun Eestis ja vastan tööpäevadel tavaliselt mõne tunni jooksul." },
    { q: "Mis keeles saame suhelda?", a: "Vene ja inglise keeles vabalt. Eesti keelt oskan algtasemel, nii et keerulisemad küsimused on parem arutada vene või inglise keeles. Lahenduse tekstid võivad olla eesti, vene ja inglise keeles." },
    { q: "Kas kood jääb minule?", a: "Jah. Saate kogu lähtekoodi ning bot, server ja muud kontod registreeritakse teie nimele." },
    { q: "Kus lahendus töötab?", a: "Pilveserveris (VPS). Seadistan selle ise ja pärast käivitamist võin seda väikese kuutasu eest hooldada või anda kõik teile üle." },
    { q: "Mida on alustamiseks vaja?", a: "Lühikest kirjeldust teie ettevõttest ja sellest, mida koduleht või bot peaks tegema. Abiks on lingid lehtedele või bottidele, mis teile meeldivad, ning tekstid, hinnad või dokumendid, mida lahendus peaks kasutama." },
    { q: "Kas saan tekste ja hindu hiljem ise muuta?", a: "Jah. Enamikus projektides on halduspaneel, kus saate hindu, teenuseid ja tekste muuta ilma arendajata." }
  ],

  projects: [
    {
      id: "bookme",
      typeLabel: "Telegrami bot",
      title: "BookMe: broneerimisbot ilusalongidele",
      tagline: "Klient broneerib aja umbes 30 sekundiga. Omanik haldab kogu graafikut Telegramis.",
      problem: "Väikesed salongid võtavad broneeringuid vastu sõnumite ja telefonikõnede kaudu. Ajad kattuvad, kliendid unustavad oma visiidi ja omanik veedab päeva sõnumitele vastates.",
      solution: [
        "Klient valib nuppudega teenuse, spetsialisti (või ükskõik kelle vabadest) ja kellaaja",
        "Enne salvestamist kontrollitakse aega uuesti, nii et kaks inimest ei saa sama aega broneerida",
        "Meeldetuletused saadetakse 24 ja 2 tundi enne visiiti, tühistada saab ühe vajutusega",
        "Omaniku paneel Telegramis: tänane graafik, tühistamised koos kliendi teavitamisega, statistika ja massteavitused",
        "Kõik broneeringud saab eksportida CSV-failina Excelisse või Google Sheetsi",
        "Otsast lõpuni testid katavad kõik dialoogid"
      ],
      preview: [
        { from: "bot", text: "Mida soovite broneerida?", buttons: ["✂️ Juukselõikus", "🧔 Habe", "💈 Mõlemad"] },
        { from: "user", text: "✂️ Juukselõikus" },
        { from: "bot", text: "🕐 Vabad ajad homme:", buttons: ["12:00", "14:00", "16:30"] },
        { from: "user", text: "14:00" },
        { from: "bot", text: "✅ Aeg on broneeritud! Tuletan meelde 24 h ja 2 h enne." }
      ]
    },
    {
      id: "shopapp",
      typeLabel: "Mini App",
      title: "ShopApp: e-pood Telegramis",
      tagline: "Täielik pood kataloogi, ostukorvi ja kaardimaksetega, mis avaneb otse Telegramis.",
      problem: "Poodidel, mis müüvad Telegrami ja Instagrami sõnumite kaudu, pole kataloogi ega ostukorvi. Iga tellimus kirjutatakse käsitsi ümber ja osa neist läheb kaotsi.",
      solution: [
        "Kataloog kategooriate, otsingu ja tootelehtedega, mis järgib kasutaja heledat või tumedat Telegrami teemat",
        "Tellimus mõne vajutusega: tarneviisid, tasuta tarne alates teatud summast ja salvestatud kontaktandmed",
        "Kaardimaksed otse Telegramis (Telegram Payments koos Stripe'iga) või tasumine kättesaamisel",
        "Iga päringu Telegrami allkirja kontrollitakse ja hinnad arvutatakse alati serveris uuesti",
        "Omanik saab iga tellimuse vestlusesse ja muudab selle olekut ühe vajutusega. Klienti teavitatakse automaatselt",
        "Hindu ja laoseisu muudetakse rakenduse Admin-vahekaardil, koodi pole vaja"
      ],
      preview: [
        { name: "Linane tekikott", price: "79 €" },
        { name: "Villane pleed", price: "64 €" },
        { name: "Lõikelaud", price: "39 €" },
        { name: "Kruus", price: "14,90 €" }
      ]
    },
    {
      id: "ai-assistant",
      typeLabel: "AI-vestlusrobot",
      title: "AI-klienditoe assistent",
      short: "Klienditugi",
      tagline: "Vastab klientide küsimustele igal ajal ettevõtte enda dokumentide põhjal ja annab vajadusel vestluse inimesele üle.",
      problem: "Klienditeenindajad vastavad iga päev samadele 20 küsimusele ja kliendid ootavad lihtsat vastust tunde.",
      solution: [
        "Vastab ainult teie hinnakirja, KKK ja tingimuste põhjal. Kui vastust seal pole, ütleb ta seda, mitte ei mõtle midagi välja",
        "Omanik lisab ja eemaldab dokumente (.txt, .md, .pdf) otse Telegramis",
        "Annab vestluse koos senise ajalooga üle klienditeenindajale, kes vastab Telegramist",
        "Saab aru ja vastab eesti, vene ja inglise keeles",
        "Kui põhimudel on ülekoormatud, lülitub varumudelile. Kasutusel on ka sisseehitatud piirangud",
        "Automaattestid katavad kõik dialoogid ja AI-osa"
      ],
      preview: [
        { from: "user", text: "Kas toote ka Tartusse?" },
        { from: "bot", text: "Jah! Tarne Tartusse võtab 1–2 päeva ja maksab 4,90 €. Üle 50 € tellimustele tasuta 🚚" },
        { from: "user", text: "Kas saan inimesega rääkida?" },
        { from: "bot", text: "Muidugi, ühendan teid kohe klienditeenindajaga 👤" }
      ]
    },
    {
      id: "leadcatcher",
      typeLabel: "Telegrami bot",
      title: "LeadCatcher: päringute kvalifitseerimise bot",
      tagline: "Muudab reklaamiklikid kvalifitseeritud päringuteks ja saadab need sekunditega müügitiimile.",
      problem: "Reklaamiklikid jõuavad sõnumitesse, müügiinimesed küsivad käsitsi samu küsimusi ja head päringud jahtuvad, sest keegi ei vasta õigel ajal.",
      solution: [
        "Lühike küsimustik nuppude ja sisendi kontrolliga ning telefoninumbri jagamine ühe vajutusega",
        "Iga päring saab hinde (kuum, soe või külm) ja märke, millisest reklaamikampaaniast see tuli",
        "Päringud ilmuvad müügigruppi. Müügiinimene võtab päringu endale ja märgib selle olekuks Ühendust võetud, Võidetud või Kaotatud",
        "Kui kuum päring ootab liiga kaua, tuleb hoiatus, ja poole pealt loobunud saavad meeldetuletuse",
        "Iga päring saadetakse Google Sheetsi või mis tahes CRM-i allkirjastatud webhookide kaudu, ebaõnnestumisel proovitakse uuesti",
        "Veebilehtede vormid jõuavad samasse voogu. Küsimused ja hindamisreeglid on ühes failis"
      ],
      preview: [
        { from: "bot", text: "Kui suur on teie keskmine kuine elektriarve?", buttons: ["50–150 €", "150–300 €", "Üle 300 €"] },
        { from: "user", text: "150–300 €" },
        { from: "bot", text: "Millal soovite paneelid paigaldada?", buttons: ["Kuu jooksul", "Sel aastal"] },
        { from: "user", text: "Kuu jooksul" },
        { from: "bot", text: "🔥 Aitäh! Spetsialist helistab teile 15 minuti jooksul." }
      ]
    },
    {
      id: "landings",
      typeLabel: "Veebileht",
      title: "Kodulehed kohalikele ettevõtetele",
      short: "Kodulehed",
      tagline: "Kiired, eelkõige telefonile mõeldud lehed, mis saadavad iga päringu otse omaniku Telegrami.",
      problem: "Paljudel väikeettevõtetel pole kodulehte või on see vana, laeb telefonis aeglaselt ega too päringuid.",
      solution: [
        "Kolm ettevõtet, kolm disaini: hambakliinik, restoran ja veebikursus",
        "Igal lehel on oma broneerimisvorm: teenus ja aeg, laud ja külaliste arv, pakett ja tase",
        "Iga päring jõuab LeadCatcheri boti kaudu omaniku Telegrami ja Google Sheetsi",
        "Tehtud eelkõige telefonile, alati nähtavate helistamis- ja broneerimisnuppudega. Iga leht on umbes 10 KB pakitud HTML-i ja fondid on oma serveris",
        "SEO alused: metasildid, lingi eelvaated ja Schema.org andmed (Dentist, Restaurant, Course)",
        "Tekstid, hinnad ja lahtiolekuajad on iga lehe jaoks ühes andmefailis, nii et muudatused ei puuduta disaini"
      ]
    },
    {
      id: "dashboard",
      typeLabel: "Veebirakendus",
      title: "Halduspaneel broneerimisbotile",
      short: "Halduspaneel",
      tagline: "Veebipaneel, kus omanik näeb boti broneeringuid, kliente ja tulu ning muudab hindu.",
      problem: "Omanik ei näe tervikpilti: mitu broneeringut tuli, millised teenused müüvad kõige paremini ja millised kliendid on käimise lõpetanud.",
      solution: [
        "Loeb boti enda andmebaasi, nii et broneeringud, kliendid ja hinnad on alati ajakohased",
        "Põhinäitajad võrdluses eelmise perioodiga, külastuste ja tulu graafik, tulu teenuste kaupa ja töötajate koormus",
        "Tipptundide soojuskaart vahetuste planeerimiseks ja vaiksete tundide soodustuste jaoks",
        "Broneeringud ja kliendid otsingu ja filtritega. Broneeringu tühistamisel saab klient teate Telegrami",
        "Teenuste, hindade ja töötajate muutmine, bot näitab muudatusi kohe",
        "Sisselogimine Telegramiga. Iga demo külastaja saab oma privaatse koopia näidisandmetest"
      ]
    }
  ]
};
