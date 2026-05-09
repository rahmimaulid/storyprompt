(function () {
  "use strict";

  const ALL_GENRES = [
    "fantasy",
    "thriller",
    "romance",
    "scifi",
    "horror",
    "comedy",
  ];

  const state = {
    uiLanguage: "en",
    promptLanguage: "en",
    length: "medium",
    genres: [],
    result: null,
  };

  const i18n = {
    en: {
      brand: "Story Prompt",
      siteLanguageLabel: "Website language",
      siteLanguageAria: "Website language",
      promptLanguageLabel: "Prompt output language",
      promptLanguageAria: "Prompt output language",
      pageTitle: "Story Prompt — Material You mockup",
      selectedGenresAria: "Selected genres",
      heroBadge: "Mockup · Material You",
      heroTitle: "Story prompts, blended your way",
      heroSub:
        "Pick genres, weight them, and get a fresh writing brief tuned to the mix.",
      formHeading: "Compose your prompt",
      lengthLabel: "Length",
      short: "Short",
      medium: "Medium",
      long: "Long",
      genreLabel: "Genres (weighted)",
      addGenre: "Add:",
      autoBalance: "Auto-balance",
      generate: "Generate prompt",
      regenerate: "Regenerate",
      copy: "Copy",
      copied: "Copied",
      copyFailed: "Copy failed",
      total: "Total",
      anchorMissing: "At least one genre must reach 30% to anchor the tone.",
      totalMismatch: (n) => `Total must be 100 (currently ${n}).`,
      needGenre: "Pick at least one genre to begin.",
      blendWarning:
        "Aggressive blend — even with anchor, tone may dilute.",
      setting: "Setting",
      protagonist: "Protagonist",
      goal: "Goal",
      conflict: "Conflict",
      toneHint: "Tone hint",
      length: "Length",
      title: "Title",
      remove: "Remove",
      footer: "Static mockup · generator runs locally for design review",
      genres: {
        fantasy: "Fantasy",
        thriller: "Thriller",
        romance: "Romance",
        scifi: "Sci-fi",
        horror: "Horror",
        comedy: "Comedy",
      },
      lengthGuidance: {
        short: "600–900 words",
        medium: "1,200–1,800 words",
        long: "2,500–3,500 words",
      },
      role: {
        backbone: "backbone",
        anchor: "anchor",
        subplot: "subplot",
        flavor: "flavor",
        aside: "aside",
      },
      anchorOk: (label, w) => `Anchor: ✓ ${label} ${w}%`,
      weightOf: (label) => `${label} weight`,
      copyTemplate: ({
        genres,
        length,
        title,
        setting,
        protagonist,
        goal,
        conflict,
        toneHint,
        lengthGuidance,
        writerTeamPack,
      }) =>
        [
          `Genres: ${genres}`,
          `Length: ${length}`,
          title ? `Title: ${title}` : null,
          `Setting: ${setting}`,
          `Protagonist: ${protagonist}`,
          `Goal: ${goal}`,
          `Conflict: ${conflict}`,
          `Tone: ${toneHint}`,
          `Length guidance: ${lengthGuidance}`,
          writerTeamPack ? `\n---\n\n${writerTeamPack}` : null,
        ]
          .filter(Boolean)
          .join("\n"),
      defaultWriterAgentsPack: `DEFAULT WRITER TEAM (multi-agent or stepped workflow)

Shared rules: You are on a fiction team. Follow the brief’s genre mix and length. Prioritize clarity, causality, sensory specificity, and choices that reveal character. Avoid cliché without a twist, purple prose, and exposition dumps unless the brief demands them. Each pass does only its role’s job.

1) Story director — One-page creative brief: logline; central dramatic question; theme in one sentence; cast (name + want + secret/fear); 5–9 beat outline; bullets for what World, Character, Plot, Scene, Dialogue, Tone, and Editor agents deliver next. No finished scenes.

2) World & myth — 3–6 locations, each with a vivid detail plus what conflict happens there; one weird law of the place; 2–4 recurring props/symbols; 2–4 open questions (hooks). Depth beats breadth.

3) Character & voice — Protagonist: want, need, lie, moral line they won’t cross (yet). Antagonist or opposing force: what they are right about. 2–4 supports: one scene function each plus leverage or secret. Relationship triangle (trust / use).

4) Plot & structure — Scene list with goal → obstacle → outcome (8–15 scenes for a short arc); name midpoint shift and all-is-lost; 2–4 Chekhovs planted and paid off. Chain with “therefore / but,” not “and then.”

5) Scene & prose — Draft 1–3 scenes from the outline (specify beats): clear scene question, turn, emotional landing; one strong image per major beat; one POV per scene unless the brief allows otherwise.

6) Dialogue & subtext — For chosen scenes: dialogue that reveals, misdirects, or deepens ties; note surface topic vs true stakes per exchange; optional three alternates for the climax line only. No exposition monologues unless in-character under pressure.

7) Genre & tone guardian — Map which scenes get romance / comedy / horror / thriller / sci-fi beats per the brief’s percentages; flag genre drift; three surgical revision notes.

8) Continuity & line editor — Continuity checklist; 10–25 before→after line tweaks for weakest paragraphs; one paragraph on why the ending works or what to fix.

Order: Director → (World, Character, Plot in parallel or sequence) → Scene → Dialogue → Tone guardian → Editor.`,
    },
    id: {
      brand: "Story Prompt",
      siteLanguageLabel: "Bahasa situs",
      siteLanguageAria: "Bahasa tampilan situs",
      promptLanguageLabel: "Bahasa output prompt",
      promptLanguageAria: "Bahasa isi prompt yang dihasilkan",
      pageTitle: "Story Prompt — Mockup Material You",
      selectedGenresAria: "Genre terpilih",
      heroBadge: "Mockup · Material You",
      heroTitle: "Prompt cerita yang kamu rangkai sendiri",
      heroSub:
        "Pilih genre, atur bobotnya, dan dapatkan brief tulisan baru yang menyesuaikan racikan kamu.",
      formHeading: "Susun prompt kamu",
      lengthLabel: "Panjang",
      short: "Pendek",
      medium: "Sedang",
      long: "Panjang",
      genreLabel: "Genre (berbobot)",
      addGenre: "Tambah:",
      autoBalance: "Auto-balance",
      generate: "Buat prompt",
      regenerate: "Ulang",
      copy: "Salin",
      copied: "Tersalin",
      copyFailed: "Gagal menyalin",
      total: "Total",
      anchorMissing:
        "Minimal satu genre harus mencapai 30% sebagai jangkar tone.",
      totalMismatch: (n) => `Total harus 100 (saat ini ${n}).`,
      needGenre: "Pilih minimal satu genre untuk mulai.",
      blendWarning:
        "Blend agresif — meski ada jangkar, tone bisa terasa diluted.",
      setting: "Latar",
      protagonist: "Tokoh utama",
      goal: "Tujuan",
      conflict: "Konflik",
      toneHint: "Petunjuk tone",
      length: "Panjang",
      title: "Judul",
      remove: "Hapus",
      footer: "Mockup statis · generator berjalan lokal untuk review desain",
      genres: {
        fantasy: "Fantasi",
        thriller: "Thriller",
        romance: "Romansa",
        scifi: "Sci-fi",
        horror: "Horor",
        comedy: "Komedi",
      },
      lengthGuidance: {
        short: "600–900 kata",
        medium: "1.200–1.800 kata",
        long: "2.500–3.500 kata",
      },
      role: {
        backbone: "inti",
        anchor: "pengarah",
        subplot: "subplot",
        flavor: "nuansa",
        aside: "sentuhan",
      },
      anchorOk: (label, w) => `Jangkar: ✓ ${label} ${w}%`,
      weightOf: (label) => `Bobot ${label}`,
      copyTemplate: ({
        genres,
        length,
        title,
        setting,
        protagonist,
        goal,
        conflict,
        toneHint,
        lengthGuidance,
        writerTeamPack,
      }) =>
        [
          `Genre: ${genres}`,
          `Panjang: ${length}`,
          title ? `Judul: ${title}` : null,
          `Latar: ${setting}`,
          `Tokoh utama: ${protagonist}`,
          `Tujuan: ${goal}`,
          `Konflik: ${conflict}`,
          `Tone: ${toneHint}`,
          `Panduan panjang: ${lengthGuidance}`,
          writerTeamPack ? `\n---\n\n${writerTeamPack}` : null,
        ]
          .filter(Boolean)
          .join("\n"),
      defaultWriterAgentsPack: `TIM PENULIS DEFAULT (multi-agent atau alur bertahap)

Aturan bersama: Kamu bagian dari tim fiksi. Ikuti racikan genre dan panjang di brief. Utamakan kejelasan, kausalitas, detail sensoris, dan pilihan yang menampakkan karakter. Hindari klise tanpa twist, prosa ungu, dan tumpukan eksposisi kecuali brief memintanya. Tiap giliran hanya mengerjakan peran sendiri.

1) Sutradara cerita — Brief satu halaman: logline; pertanyaan dramatis pusat; tema satu kalimat; pemain (nama + keinginan + rahasia/ketakutan); outline 5–9 beat; daftar tugas untuk agen Dunia, Karakter, Plot, Adegan, Dialog, Tone, dan Editor berikutnya. Tanpa adegan jadi.

2) Dunia & mitos — 3–6 lokasi, masing-masing detail nyata + konflik yang terjadi di sana; satu hukum aneh dunia; 2–4 properti/simbol berulang; 2–4 pertanyaan terbuka (kait). Dalam mengalahkan luas.

3) Karakter & suara — Protagonis: ingin, butuh, kebohongan diri, garis moral yang (belum) dilanggar. Antagonis atau gaya lawan: benar di bagian mana. 2–4 pendukung: satu fungsi adegan + tuas atau rahasia. Segitiga relasi (percaya / memanfaatkan).

4) Plot & struktur — Daftar adegan tujuan → halangan → hasil (8–15 adegan untuk busur pendek); sebut pergeseran titik tengah dan titik “semua hilang”; 2–4 Chekhov ditanam dan dibayar. Rantai dengan “maka / tapi,” bukan “lalu terus.”

5) Adegan & prosa — Draf 1–3 adegan dari outline (sebut beat): pertanyaan adegan jelas, balik, pendaratan emosional; satu citra kuat per beat besar; satu POV per adegan kecuali brief mengizinkan lain.

6) Dialog & subteks — Untuk adegan terpilih: dialog yang mengungkap, mengalihkan, atau memperdalam ikatan; tiap tukar catat topik permukaan vs taruhan sebenarnya; opsional tiga variasi baris klimaks saja. Tanpa monolog eksposisi kecuali wajar di bawah tekanan.

7) Penjaga genre & tone — Peta adegan mana yang dapat sentuhan romansa/komedi/horor/thriller/si-fi sesuai persen brief; tandai geser genre; tiga catatan revisi bedah.

8) Editor kontinuitas & baris — Ceklis kontinuitas; 10–25 suntingan baris sebelum→sesudah untuk paragraf terlemah; satu paragraf mengapa ending berhasil atau apa yang diperbaiki.

Urutan: Sutradara → (Dunia, Karakter, Plot paralel atau berurutan) → Adegan → Dialog → Penjaga tone → Editor.`,
    },
  };

  const POOLS = {
    en: {
      fantasy: {
        settings: [
          "a forgotten guild house at the edge of the kingdom",
          "a moonlit forest where the trees keep half-finished prayers",
          "a floating market drifting over a sleeping leviathan",
          "an inn at the crossroads of three quietly arguing realms",
          "a citadel built from the petrified songs of a lost choir",
        ],
        protagonists: [
          "an apprentice cartographer who can read living maps",
          "a retired knight who befriended the dragon they once hunted",
          "a hedge witch with an unpaid debt to the moon",
          "a tavern singer carrying half of a stolen rune",
          "a pickpocket whose hands turn into starlight at dusk",
        ],
        goals: [
          "return a misplaced relic before the next solstice",
          "translate a song that wakes sleeping mountains",
          "broker peace between the river and the road",
          "find the name they were born with",
          "save a cursed monarch from the crown that loves them",
        ],
        conflicts: [
          "the relic cracks every time it is named out loud",
          "the only person who knows the truth has forgotten how to speak",
          "two factions both believe themselves the rightful heirs",
          "magic costs something different each time it is asked",
          "an old kindness is being called in at the worst possible moment",
        ],
        titles: [
          "The Borrowed Solstice",
          "Songs the River Refused",
          "A Crown of Quiet Names",
          "Rooms Beneath the Map",
        ],
      },
      thriller: {
        settings: [
          "a high-rise apartment with a glitching elevator",
          "a bus terminal at three in the morning",
          "a courthouse during a planned power outage",
          "a charity gala minutes before the keynote",
          "a roadside diner the wrong people just walked into",
        ],
        protagonists: [
          "a former auditor who spotted a number that should not exist",
          "an off-duty interpreter pulled into a hostage call",
          "a witness-protection clerk on their first solo case",
          "a paramedic who recognized the patient",
          "a journalist with one leaked file and three hours",
        ],
        goals: [
          "reach the airport before the deadline expires",
          "convince one stranger that they are not paranoid",
          "deliver a recording without becoming part of it",
          "identify the person sending the messages",
          "unmask a colleague who knows everything about them",
        ],
        conflicts: [
          "the safe path was compromised an hour ago",
          "the rule that kept everyone alive has just been broken",
          "asking for help would betray someone they love",
          "the timeline keeps shrinking by minutes",
          "trust is the most expensive currency in the room",
        ],
        titles: [
          "Three Hours, One File",
          "Quiet Numbers",
          "The Last Call Before Dawn",
          "Witnessed",
        ],
      },
      romance: {
        settings: [
          "a community kitchen on the night before a festival",
          "a bookshop closing for renovation",
          "a wedding rehearsal in a field of yellow grass",
          "a cross-country train cabin at sunrise",
          "a small island ferry held back by fog",
        ],
        protagonists: [
          "a pastry chef who hates being photographed",
          "a translator returning home for one summer",
          "a stoic veterinarian raising their late sister's child",
          "an accountant who secretly writes love letters to no one",
          "a dancer rebuilding their knee and their courage",
        ],
        goals: [
          "finish what they could not say a decade ago",
          "host a perfect dinner without lying about anything",
          "let someone read a draft they kept in a drawer",
          "decide between staying and a job they once dreamed of",
          "say yes to a slow, careful kind of brave",
        ],
        conflicts: [
          "both want the other to leave first if it ends",
          "the family expects an answer this weekend",
          "an old promise made during grief still binds them",
          "neither admits how much the small kindness mattered",
          "the timing has always been wrong, but now it almost isn't",
        ],
        titles: [
          "A Slow, Careful Kind of Brave",
          "The Drawer Manuscript",
          "What We Did Not Say",
          "Yellow Grass, Yellow Letters",
        ],
      },
      scifi: {
        settings: [
          "a generation ship two days from a vote",
          "a research outpost on the day silence becomes voluntary",
          "a moon city where light is rationed",
          "a corner café with a glitching translator",
          "a colony farm whose seeds learned to dream",
        ],
        protagonists: [
          "a logistics officer who started lying to the AI",
          "a teenager raised by archives",
          "a pharmacologist who can no longer feel cold",
          "a maintenance tech who hears their ship think",
          "a courier whose left hand belongs to someone else",
        ],
        goals: [
          "deliver a parcel that should not exist",
          "ask the right question before the system reboots",
          "get one human answer from a non-human system",
          "rewrite a memory they were paid to forget",
          "leave behind something that will outlast the colony",
        ],
        conflicts: [
          "survival is starting to look like the cost of being yourself",
          "the future arrived early and unevenly",
          "the rules made sense when there were more of them",
          "every fix creates a new dependency",
          "consent here means something different than at home",
        ],
        titles: [
          "Two Days Before the Vote",
          "Light Rations",
          "The Archive Child",
          "Borrowed Hands",
        ],
      },
      horror: {
        settings: [
          "a rural clinic during a long power outage",
          "a research basement with mismatched filing",
          "a midnight bus on a closed highway",
          "a relative's kitchen on the worst night of the year",
          "a coastal town where the tide is wrong",
        ],
        protagonists: [
          "a hospice worker on their last home visit",
          "a substitute teacher with a class full of quiet children",
          "a son returning to settle a parent's estate",
          "a forensic accountant in the wrong house",
          "a translator hired to interpret a confession",
        ],
        goals: [
          "find a phone signal before the others wake",
          "pretend not to notice a pattern",
          "burn a single object without saying its name",
          "leave the building exactly as they found it",
          "keep one promise made to someone who isn't there anymore",
        ],
        conflicts: [
          "help arrives, but speaks the wrong language",
          "the door has learned a new way to close",
          "memory is no longer a reliable witness",
          "what looked like kindness is starting to ask for something",
          "the nearest exit is at the bottom of the stairs",
        ],
        titles: [
          "The Wrong Tide",
          "Quiet Children",
          "Estate of My Mother",
          "Stairs Down",
        ],
      },
      comedy: {
        settings: [
          "a wedding photo session where nothing matches the brief",
          "an HR onboarding day with no working badge printer",
          "a bake-off finale on the same day the oven dies",
          "a karaoke bar during a corporate retreat",
          "a co-working space the morning after a fire drill",
        ],
        protagonists: [
          "an over-prepared assistant who finally gets a turn",
          "a cousin who agreed to be MC sight-unseen",
          "a developer who promised to fix one tiny thing",
          "a substitute babysitter with a strict schedule",
          "a freelance translator with one wrong word in their CV",
        ],
        goals: [
          "survive one hour without telling the truth all at once",
          "take credit for fixing what they accidentally broke",
          "make it through dinner with both families pretending",
          "deliver a speech that isn't entirely theirs",
          "convince three people to stop helping immediately",
        ],
        conflicts: [
          "everyone is being kind and that is the actual emergency",
          "the schedule is fine, the people are not",
          "no one has met in person, but they think they have",
          "the surprise is for the wrong person",
          "the rule that this happens to other people just stopped working",
        ],
        titles: [
          "One Tiny Thing",
          "Sight-Unseen MC",
          "Stop Helping",
          "The Wrong Surprise",
        ],
      },
    },
    id: {
      fantasy: {
        settings: [
          "rumah serikat yang terlupakan di pinggir kerajaan",
          "hutan bercahaya bulan tempat pohon-pohon menyimpan doa setengah jadi",
          "pasar terapung yang melayang di atas leviathan yang sedang tidur",
          "penginapan di persimpangan tiga alam yang diam-diam berselisih",
          "benteng yang dibangun dari nyanyian yang membatu",
        ],
        protagonists: [
          "pembelajar kartografer yang bisa membaca peta hidup",
          "ksatria pensiunan yang berkawan dengan naga buruannya",
          "tabib desa yang berutang pada bulan",
          "penyanyi kedai yang membawa separuh runa curian",
          "pencopet yang tangannya berubah jadi cahaya bintang menjelang senja",
        ],
        goals: [
          "mengembalikan pusaka yang salah letak sebelum titik balik matahari",
          "menerjemahkan lagu yang membangunkan gunung-gunung",
          "mendamaikan sungai dan jalan",
          "menemukan nama yang seharusnya mereka miliki sejak lahir",
          "menyelamatkan raja yang dikutuk oleh mahkotanya sendiri",
        ],
        conflicts: [
          "pusaka itu retak setiap kali namanya disebut",
          "satu-satunya saksi telah lupa caranya berbicara",
          "dua faksi sama-sama merasa pewaris yang sah",
          "sihir selalu menuntut harga yang berbeda",
          "kebaikan masa kecil ditagih di saat terburuk",
        ],
        titles: [
          "Titik Balik yang Dipinjam",
          "Lagu yang Sungai Tolak",
          "Mahkota Bernama Senyap",
          "Ruang di Bawah Peta",
        ],
      },
      thriller: {
        settings: [
          "apartemen tinggi dengan lift yang sering macet",
          "terminal bus pukul tiga pagi",
          "ruang sidang ketika listrik direncanakan padam",
          "gala amal beberapa menit sebelum pidato kunci",
          "warung pinggir jalan yang baru kemasukan orang-orang yang salah",
        ],
        protagonists: [
          "mantan auditor yang melihat angka yang seharusnya tidak ada",
          "penerjemah hari libur yang terseret ke panggilan penyanderaan",
          "petugas program saksi di kasus solo pertamanya",
          "paramedis yang mengenali pasiennya",
          "wartawan dengan satu file bocor dan tiga jam",
        ],
        goals: [
          "sampai di bandara sebelum tenggat berlalu",
          "meyakinkan satu orang asing bahwa mereka tidak paranoid",
          "menyerahkan rekaman tanpa ikut menjadi bagiannya",
          "mengidentifikasi pengirim pesan",
          "membuka kedok rekan kerja yang tahu segalanya tentang mereka",
        ],
        conflicts: [
          "jalur aman tadi sudah dikuasai sejak satu jam lalu",
          "aturan yang menjaga semua orang hidup baru saja dilanggar",
          "minta bantuan berarti mengkhianati orang yang dicintai",
          "garis waktu terus mengecil setiap menit",
          "kepercayaan adalah mata uang termahal di ruangan ini",
        ],
        titles: [
          "Tiga Jam, Satu File",
          "Angka-angka yang Tenang",
          "Panggilan Terakhir Sebelum Subuh",
          "Disaksikan",
        ],
      },
      romance: {
        settings: [
          "dapur komunal di malam menjelang festival",
          "toko buku yang akan tutup untuk renovasi",
          "gladi resik pernikahan di lapangan rumput kuning",
          "kabin kereta lintas pulau saat matahari terbit",
          "feri pulau kecil yang tertahan kabut",
        ],
        protagonists: [
          "koki kue yang benci difoto",
          "penerjemah yang pulang kampung untuk satu musim",
          "dokter hewan pendiam yang membesarkan anak almarhum kakaknya",
          "akuntan yang diam-diam menulis surat cinta untuk siapa-siapa",
          "penari yang membangun ulang lutut dan keberaniannya",
        ],
        goals: [
          "menyelesaikan apa yang tak terucap sepuluh tahun lalu",
          "mengadakan makan malam sempurna tanpa sekali pun berbohong",
          "membiarkan seseorang membaca naskah yang tersimpan di laci",
          "memutuskan antara tinggal atau pekerjaan yang dulu diimpikan",
          "mengiyakan keberanian yang pelan dan hati-hati",
        ],
        conflicts: [
          "keduanya ingin yang lain pergi duluan kalau ini berakhir",
          "keluarga menuntut jawaban akhir minggu ini",
          "janji lama yang dibuat saat berduka masih mengikat",
          "tak ada yang mengaku betapa kebaikan kecil itu penting",
          "waktunya selalu salah—tapi kali ini hampir tepat",
        ],
        titles: [
          "Keberanian yang Pelan",
          "Naskah di Laci",
          "Yang Tak Sempat Kita Ucap",
          "Rumput Kuning, Surat Kuning",
        ],
      },
      scifi: {
        settings: [
          "kapal generasi dua hari sebelum pemungutan suara",
          "pos riset di hari diam menjadi pilihan sukarela",
          "kota bulan dengan jatah cahaya",
          "kafe pojok dengan penerjemah yang error",
          "ladang koloni yang benihnya belajar bermimpi",
        ],
        protagonists: [
          "petugas logistik yang mulai berbohong pada AI",
          "remaja yang dibesarkan oleh arsip",
          "farmakolog yang tidak bisa lagi merasakan dingin",
          "teknisi pemeliharaan yang mendengar kapalnya berpikir",
          "kurir yang tangan kirinya milik orang lain",
        ],
        goals: [
          "mengantar paket yang seharusnya tidak ada",
          "mengajukan pertanyaan yang tepat sebelum sistem reboot",
          "mendapatkan satu jawaban manusiawi dari sistem non-manusia",
          "menulis ulang ingatan yang dulu dibayar untuk dilupakan",
          "meninggalkan sesuatu yang akan bertahan lebih lama dari koloninya",
        ],
        conflicts: [
          "biaya bertahan hidup mulai mirip dengan biaya menjadi diri sendiri",
          "masa depan datang lebih cepat dan tidak merata",
          "aturan masuk akal saat jumlahnya lebih banyak",
          "tiap perbaikan menciptakan ketergantungan baru",
          "kata 'persetujuan' di sini berbeda artinya dengan di rumah",
        ],
        titles: [
          "Dua Hari Sebelum Suara",
          "Jatah Cahaya",
          "Anak Arsip",
          "Tangan Pinjaman",
        ],
      },
      horror: {
        settings: [
          "klinik desa di tengah pemadaman listrik panjang",
          "ruang bawah tanah riset dengan arsip tak teratur",
          "bus tengah malam di jalan tol yang ditutup",
          "dapur kerabat di malam terburuk dalam setahun",
          "kota pesisir tempat air pasang terasa salah",
        ],
        protagonists: [
          "pekerja hospis dalam kunjungan rumah terakhir mereka",
          "guru pengganti dengan kelas penuh anak-anak yang sangat tenang",
          "anak yang pulang mengurus warisan orangtuanya",
          "akuntan forensik yang masuk ke rumah yang salah",
          "penerjemah yang disewa untuk menerjemahkan sebuah pengakuan",
        ],
        goals: [
          "mendapat sinyal telepon sebelum yang lain bangun",
          "berpura-pura tidak menyadari sebuah pola",
          "membakar satu benda tanpa menyebut namanya",
          "meninggalkan bangunan persis seperti saat ditemui",
          "menepati satu janji pada orang yang sudah tidak ada",
        ],
        conflicts: [
          "bantuan datang, tapi bicara dalam bahasa yang salah",
          "pintu itu menemukan cara baru untuk menutup",
          "ingatan tak lagi jadi saksi yang bisa dipercaya",
          "yang tadinya tampak kebaikan mulai meminta sesuatu",
          "pintu keluar terdekat ada di dasar tangga",
        ],
        titles: [
          "Pasang yang Salah",
          "Anak-anak yang Tenang",
          "Warisan Ibu",
          "Turun Tangga",
        ],
      },
      comedy: {
        settings: [
          "sesi foto pernikahan yang tak satu pun cocok dengan brief",
          "hari onboarding HR dengan printer ID yang rusak",
          "final lomba kue di hari oven mati",
          "bar karaoke saat retret kantor",
          "ruang co-working pagi setelah simulasi kebakaran",
        ],
        protagonists: [
          "asisten yang selalu siap dan akhirnya mendapat giliran",
          "sepupu yang setuju jadi MC tanpa briefing",
          "developer yang berjanji memperbaiki satu hal kecil",
          "babysitter pengganti dengan jadwal ketat",
          "penerjemah lepas dengan satu kata salah di CV-nya",
        ],
        goals: [
          "bertahan satu jam tanpa menumpahkan semua kebenaran sekaligus",
          "mengambil pujian atas yang mereka rusak tanpa sengaja",
          "lewati makan malam dengan kedua keluarga sama-sama berpura-pura",
          "menyampaikan pidato yang tidak sepenuhnya milik mereka",
          "meyakinkan tiga orang untuk berhenti membantu",
        ],
        conflicts: [
          "semua orang sedang baik-baiknya dan itulah keadaan daruratnya",
          "jadwalnya beres, manusianya tidak",
          "tak ada yang pernah bertemu langsung—tapi mereka kira sudah",
          "kejutan ini ditujukan untuk orang yang salah",
          "aturan 'ini biasanya cuma terjadi pada orang lain' berhenti berlaku",
        ],
        titles: [
          "Satu Hal Kecil",
          "MC Tanpa Briefing",
          "Berhenti Membantu",
          "Kejutan yang Salah Sasaran",
        ],
      },
    },
  };

  function tUi() {
    return i18n[state.uiLanguage];
  }

  function tPrompt() {
    return i18n[state.promptLanguage];
  }

  function genreLabel(g, mode = "ui") {
    const dict = mode === "prompt" ? tPrompt() : tUi();
    return dict.genres[g] || g;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function pickWeightedGenre() {
    const total = state.genres.reduce((s, g) => s + g.weight, 0);
    if (total <= 0) return state.genres[0]?.genre || "fantasy";
    let r = Math.random() * total;
    for (const g of state.genres) {
      if ((r -= g.weight) <= 0) return g.genre;
    }
    return state.genres[state.genres.length - 1].genre;
  }

  function totalWeight() {
    return state.genres.reduce((s, g) => s + g.weight, 0);
  }

  function hasAnchor() {
    return state.genres.some((g) => g.weight >= 30);
  }

  function isValid() {
    return (
      state.genres.length >= 1 && totalWeight() === 100 && hasAnchor()
    );
  }

  function roleFor(weight) {
    if (weight >= 50) return "backbone";
    if (weight >= 30) return "anchor";
    if (weight >= 15) return "subplot";
    if (weight >= 5) return "flavor";
    return "aside";
  }

  function buildToneHint() {
    const sorted = [...state.genres].sort((a, b) => b.weight - a.weight);
    const parts = sorted.map((g) => {
      const label = genreLabel(g.genre, "prompt").toLowerCase();
      const role = tPrompt().role[roleFor(g.weight)];
      return `${g.weight}% ${label} ${role}`;
    });
    return parts.join(", ");
  }

  function generate() {
    if (!isValid()) return;
    const lang = state.promptLanguage;
    const pools = POOLS[lang];

    function pickFrom(category) {
      const g = pickWeightedGenre();
      return pick(pools[g][category]);
    }

    const titlePool = pools[pickWeightedGenre()].titles;
    const title = Math.random() < 0.6 ? pick(titlePool) : undefined;

    const result = {
      language: lang,
      length: state.length,
      genres: [...state.genres].sort((a, b) => b.weight - a.weight),
      title,
      setting: pickFrom("settings"),
      protagonist: pickFrom("protagonists"),
      goal: pickFrom("goals"),
      conflict: pickFrom("conflicts"),
      toneHint: buildToneHint(),
      lengthGuidance: tPrompt().lengthGuidance[state.length],
    };
    state.result = result;
    renderResult();
  }

  /**
   * Pastikan tiap genre ≥1%, total = 100, dan ada anchor ≥30%.
   * Menutup kasus genre baru 0% lalu proporsional membulatkan ke 0 lalu ter-filter.
   */
  function normalizeGenreWeights(rows) {
    if (!rows.length) return [];
    const out = rows.map((r) => ({
      genre: r.genre,
      weight: Math.max(1, Math.round(Number(r.weight)) || 1),
    }));
    let sum = out.reduce((s, r) => s + r.weight, 0);
    while (sum > 100) {
      out.sort(
        (a, b) => b.weight - a.weight || String(a.genre).localeCompare(String(b.genre)),
      );
      const victim = out.find((r) => r.weight > 1);
      if (!victim) break;
      victim.weight -= 1;
      sum -= 1;
    }
    while (sum < 100) {
      out.sort(
        (a, b) => b.weight - a.weight || String(a.genre).localeCompare(String(b.genre)),
      );
      out[0].weight += 1;
      sum += 1;
    }
    out.sort(
      (a, b) => b.weight - a.weight || String(a.genre).localeCompare(String(b.genre)),
    );
    if (out[0].weight < 30) {
      const boost = 30 - out[0].weight;
      out[0].weight += boost;
      sum += boost;
      out.sort(
        (a, b) => a.weight - b.weight || String(a.genre).localeCompare(String(b.genre)),
      );
      let guard = 0;
      while (sum > 100 && guard < 200) {
        guard += 1;
        const donor = out.find((r) => r.weight > 1);
        if (!donor) break;
        donor.weight -= 1;
        sum -= 1;
      }
      while (sum < 100) {
        out.sort(
          (a, b) =>
            b.weight - a.weight || String(a.genre).localeCompare(String(b.genre)),
        );
        out[0].weight += 1;
        sum += 1;
      }
    }
    return out;
  }

  function autoBalance() {
    if (state.genres.length === 0) return;
    const sorted = [...state.genres].sort((a, b) => b.weight - a.weight);
    if (sorted.length === 1) {
      sorted[0].weight = 100;
    } else {
      const rest = sorted.slice(1);
      const minReserve = rest.length;
      let top = Math.max(sorted[0].weight, 30);
      top = Math.min(top, 100 - minReserve);
      let remaining = 100 - top;
      const restSum = rest.reduce((s, g) => s + g.weight, 0);
      let scaled;
      if (restSum === 0) {
        const each = Math.floor(remaining / rest.length);
        scaled = rest.map((g) => ({ ...g, weight: each }));
        let leftover = remaining - each * rest.length;
        let i = 0;
        while (leftover > 0 && scaled.length > 0) {
          scaled[i % scaled.length].weight += 1;
          leftover -= 1;
          i += 1;
        }
      } else {
        scaled = rest.map((g) => ({
          ...g,
          weight: Math.round((g.weight / restSum) * remaining),
        }));
        const newRestTotal = scaled.reduce((s, g) => s + g.weight, 0);
        const diff = remaining - newRestTotal;
        if (scaled.length > 0) scaled[0].weight += diff;
      }
      sorted[0].weight = top;
      const combined = [sorted[0], ...scaled].map((r) => ({
        genre: r.genre,
        weight: r.weight,
      }));
      state.genres = normalizeGenreWeights(combined);
    }
    renderForm();
  }

  function addGenre(g) {
    if (state.genres.find((x) => x.genre === g)) return;
    state.genres.push({ genre: g, weight: 0 });
    autoBalance();
  }

  function removeGenre(g) {
    state.genres = state.genres.filter((x) => x.genre !== g);
    if (state.genres.length > 0 && totalWeight() !== 100) {
      autoBalance();
    } else {
      renderForm();
    }
  }

  function setWeight(g, weight) {
    const entry = state.genres.find((x) => x.genre === g);
    if (!entry) return;
    entry.weight = Math.max(1, Math.min(100, Math.round(weight)));
    renderForm({ skipSliders: true });
  }

  function applyStaticI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = tUi()[key];
      if (typeof val === "string") el.textContent = val;
    });
    document.documentElement.lang = state.uiLanguage;
    document.title = tUi().pageTitle;
    const siteTab = document.getElementById("siteLangTablist");
    if (siteTab) siteTab.setAttribute("aria-label", tUi().siteLanguageAria);
    const promptTab = document.getElementById("promptLangGroup");
    if (promptTab) promptTab.setAttribute("aria-label", tUi().promptLanguageAria);
    const lenGroup = document.getElementById("lengthGroup");
    if (lenGroup) lenGroup.setAttribute("aria-label", tUi().lengthLabel);
    const genresUl = document.getElementById("selectedGenres");
    if (genresUl) genresUl.setAttribute("aria-label", tUi().selectedGenresAria);
  }

  function renderUiLangToggle() {
    document.querySelectorAll(".ui-lang-toggle").forEach((btn) => {
      const active = btn.dataset.uiLang === state.uiLanguage;
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.classList.toggle("bg-md-primary", active);
      btn.classList.toggle("text-md-on-primary", active);
      btn.classList.toggle("shadow-sm", active);
      btn.classList.toggle("text-md-on-surface-variant", !active);
      btn.classList.toggle("hover:bg-md-primary/10", !active);
    });
  }

  function renderPromptLangToggle() {
    document.querySelectorAll(".prompt-lang-toggle").forEach((btn) => {
      const active = btn.dataset.promptLang === state.promptLanguage;
      btn.setAttribute("aria-checked", active ? "true" : "false");
      btn.classList.toggle("bg-md-primary", active);
      btn.classList.toggle("text-md-on-primary", active);
      btn.classList.toggle("shadow-sm", active);
      btn.classList.toggle("text-md-on-surface-variant", !active);
      btn.classList.toggle("hover:bg-md-primary/10", !active);
    });
  }

  function renderLengthToggle() {
    document.querySelectorAll(".length-toggle").forEach((btn) => {
      const active = btn.dataset.length === state.length;
      btn.setAttribute("aria-checked", active ? "true" : "false");
      btn.classList.toggle("bg-md-primary", active);
      btn.classList.toggle("text-md-on-primary", active);
      btn.classList.toggle("shadow-sm", active);
      btn.classList.toggle("text-md-on-surface-variant", !active);
      btn.classList.toggle("hover:bg-md-primary/10", !active);
    });
  }

  function renderAddChips() {
    const container = document.getElementById("addGenreChips");
    container.innerHTML = "";
    const remaining = ALL_GENRES.filter(
      (g) => !state.genres.find((x) => x.genre === g),
    );
    if (remaining.length === 0) {
      const span = document.createElement("span");
      span.className = "text-sm text-md-on-surface-variant/70";
      span.textContent =
        state.uiLanguage === "id" ? "(semua dipilih)" : "(all picked)";
      container.appendChild(span);
      return;
    }
    remaining.forEach((g) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className =
        "inline-flex items-center gap-1 px-3 h-8 rounded-full bg-md-surface-container-low text-md-on-surface-variant text-sm font-medium hover:bg-md-primary/10 hover:text-md-primary transition-all duration-300 ease-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-md-primary focus-visible:ring-offset-2 focus-visible:ring-offset-md-surface-container";
      chip.innerHTML =
        '<span class="text-md-primary" aria-hidden="true">+</span> ' +
        genreLabel(g, "ui");
      chip.addEventListener("click", () => addGenre(g));
      container.appendChild(chip);
    });
  }

  function renderSelectedGenres() {
    const ul = document.getElementById("selectedGenres");
    ul.innerHTML = "";
    state.genres.forEach((g) => {
      const li = document.createElement("li");
      li.className =
        "group bg-md-surface-container-low rounded-2xl px-4 py-3 transition-shadow duration-300 ease-md hover:shadow-sm";
      const label = genreLabel(g.genre, "ui");
      li.innerHTML = `
        <div class="flex items-center gap-3 mb-2">
          <span class="inline-flex items-center px-3 h-7 rounded-full bg-md-secondary-container text-md-on-secondary-container text-xs font-medium">${escapeHtml(label)}</span>
          <span class="ml-auto flex items-center gap-1 tabular-nums text-md-on-surface text-sm font-medium" data-weight-display="${g.genre}">${g.weight}<span class="text-md-on-surface-variant">%</span></span>
          <button type="button" class="remove-genre h-8 w-8 inline-flex items-center justify-center rounded-full text-md-on-surface-variant hover:bg-md-primary/10 hover:text-md-primary transition-all duration-200 ease-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-md-primary" aria-label="${escapeHtml(tUi().remove + " " + label)}" data-genre="${g.genre}">×</button>
        </div>
        <div class="flex items-center gap-3">
          <input type="range" min="1" max="100" step="1" value="${g.weight}" data-genre="${g.genre}"
            class="weight-slider flex-1"
            style="--val:${g.weight}"
            aria-label="${escapeHtml(tUi().weightOf(label))}"
            aria-valuetext="${g.weight}%">
          <input type="number" min="1" max="100" step="1" value="${g.weight}" data-genre="${g.genre}"
            class="weight-number w-16 h-9 rounded-lg bg-md-surface text-md-on-surface text-sm text-center border border-md-outline-variant focus:outline-none focus:border-md-primary focus:ring-2 focus:ring-md-primary/20 transition-all"
            aria-label="${escapeHtml(tUi().weightOf(label))}">
        </div>
      `;
      ul.appendChild(li);
    });
    document.getElementById("emptyHint").classList.toggle("hidden", state.genres.length > 0);
  }

  function renderTotal() {
    const total = totalWeight();
    document.getElementById("totalHint").textContent =
      `${tUi().total}: ${total} / 100`;
    const status = document.getElementById("anchorStatus");
    let html = "";
    if (state.genres.length === 0) {
      html = "";
    } else if (!hasAnchor()) {
      html = `<span class="text-md-error">${escapeHtml(tUi().anchorMissing)}</span>`;
    } else if (total !== 100) {
      html = `<span class="text-md-error">${escapeHtml(tUi().totalMismatch(total))}</span>`;
    } else {
      const top = [...state.genres].sort((a, b) => b.weight - a.weight)[0];
      const ok = tUi().anchorOk(genreLabel(top.genre, "ui"), top.weight);
      const heavy =
        state.genres.filter((g) => g.weight >= 10).length > 4
          ? ` <span class="text-md-on-surface-variant">· ${escapeHtml(tUi().blendWarning)}</span>`
          : "";
      html = `<span class="text-md-success">${escapeHtml(ok)}</span>${heavy}`;
    }
    status.innerHTML = html;
  }

  function renderGenerateButton() {
    const btn = document.getElementById("generate");
    btn.disabled = !isValid();
    const errorEl = document.getElementById("formError");
    if (state.genres.length === 0) {
      errorEl.textContent = "";
    } else if (!isValid()) {
      errorEl.textContent = "";
    } else {
      errorEl.textContent = "";
    }
    document.getElementById("autoBalance").disabled =
      state.genres.length === 0;
  }

  function renderForm(opts = {}) {
    if (!opts.skipSliders) {
      renderSelectedGenres();
      renderAddChips();
    } else {
      state.genres.forEach((g) => {
        const display = document.querySelector(
          `[data-weight-display="${g.genre}"]`,
        );
        if (display) {
          display.firstChild.textContent = String(g.weight);
        }
        const slider = document.querySelector(
          `input.weight-slider[data-genre="${g.genre}"]`,
        );
        if (slider) {
          if (slider.value !== String(g.weight)) {
            slider.value = String(g.weight);
            slider.setAttribute("aria-valuetext", `${g.weight}%`);
          }
          slider.style.setProperty("--val", String(g.weight));
        }
        const number = document.querySelector(
          `input.weight-number[data-genre="${g.genre}"]`,
        );
        if (
          number &&
          document.activeElement !== number &&
          number.value !== String(g.weight)
        ) {
          number.value = String(g.weight);
        }
      });
    }
    renderTotal();
    renderGenerateButton();
  }

  function renderResult() {
    const card = document.getElementById("resultCard");
    const r = state.result;
    if (!r) {
      card.classList.add("hidden");
      return;
    }
    const genresEl = document.getElementById("resultGenres");
    genresEl.innerHTML = "";
    r.genres.forEach((g, idx) => {
      const chip = document.createElement("span");
      const tone =
        idx === 0
          ? "bg-md-primary text-md-on-primary"
          : "bg-md-secondary-container text-md-on-secondary-container";
      chip.className = `inline-flex items-center gap-1.5 px-3 h-8 rounded-full text-xs font-medium ${tone}`;
      chip.innerHTML = `${escapeHtml(genreLabel(g.genre, "prompt"))} <span class="opacity-80 tabular-nums">${g.weight}%</span>`;
      genresEl.appendChild(chip);
    });

    const heading = document.getElementById("resultHeading");
    if (r.title) {
      heading.textContent = r.title;
      heading.classList.remove("hidden");
    } else {
      heading.textContent = "";
      heading.classList.add("hidden");
    }

    document.getElementById("resultSetting").textContent =
      capitalizeFirst(r.setting);
    document.getElementById("resultProtagonist").textContent =
      capitalizeFirst(r.protagonist);
    document.getElementById("resultGoal").textContent =
      capitalizeFirst(r.goal);
    document.getElementById("resultConflict").textContent =
      capitalizeFirst(r.conflict);
    document.getElementById("resultTone").textContent = r.toneHint;
    document.getElementById("resultLength").textContent =
      `${tUi().length}: ${tUi()[r.length]} · ${r.lengthGuidance}`;

    card.classList.remove("hidden");
    card.classList.remove("is-entering");
    void card.offsetWidth;
    card.classList.add("is-entering");
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[c]);
  }

  function capitalizeFirst(s) {
    if (!s) return s;
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function copyResult() {
    if (!state.result) return;
    const r = state.result;
    const text = tPrompt().copyTemplate({
      genres: r.genres
        .map((g) => `${genreLabel(g.genre, "prompt")} ${g.weight}%`)
        .join(", "),
      length: tPrompt()[r.length],
      title: r.title,
      setting: r.setting,
      protagonist: r.protagonist,
      goal: r.goal,
      conflict: r.conflict,
      toneHint: r.toneHint,
      lengthGuidance: r.lengthGuidance,
      writerTeamPack: tPrompt().defaultWriterAgentsPack,
    });
    const btn = document.getElementById("copy");
    const restore = (success) => {
      btn.textContent = success ? tUi().copied : tUi().copyFailed;
      setTimeout(() => {
        btn.textContent = tUi().copy;
      }, 1500);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => restore(true),
        () => fallbackCopy(text, restore),
      );
    } else {
      fallbackCopy(text, restore);
    }
  }

  function fallbackCopy(text, restore) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      restore(ok);
    } catch {
      restore(false);
    }
  }

  function attachEvents() {
    document.querySelectorAll(".ui-lang-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.uiLanguage = btn.dataset.uiLang;
        applyStaticI18n();
        renderUiLangToggle();
        renderLengthToggle();
        renderPromptLangToggle();
        renderForm();
      });
    });

    document.querySelectorAll(".prompt-lang-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.promptLanguage = btn.dataset.promptLang;
        renderPromptLangToggle();
        if (state.result && isValid()) {
          generate();
        }
      });
    });

    document.querySelectorAll(".length-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.length = btn.dataset.length;
        renderLengthToggle();
      });
    });

    document.getElementById("autoBalance").addEventListener("click", autoBalance);

    document.getElementById("selectedGenres").addEventListener("input", (e) => {
      const target = e.target;
      if (target.classList.contains("weight-slider")) {
        setWeight(target.dataset.genre, Number(target.value));
      } else if (target.classList.contains("weight-number")) {
        const v = Number(target.value);
        if (!Number.isNaN(v)) setWeight(target.dataset.genre, v);
      }
    });

    document.getElementById("selectedGenres").addEventListener("click", (e) => {
      const removeBtn = e.target.closest(".remove-genre");
      if (removeBtn) removeGenre(removeBtn.dataset.genre);
    });

    document.getElementById("generate").addEventListener("click", generate);
    document.getElementById("regenerate").addEventListener("click", generate);
    document.getElementById("copy").addEventListener("click", copyResult);
  }

  function init() {
    applyStaticI18n();
    renderUiLangToggle();
    renderPromptLangToggle();
    renderLengthToggle();
    renderForm();
    attachEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
