// ============================================================
// DATA KONTEN — Aqidatul Awam, Sifat Rasul, Ta'lim Muta'allim
// Semua materi disimpan di sini supaya mudah dikoreksi/diedit.
// ============================================================

const DATA = {

  // ── 20 Sifat Wajib & Muhal Allah ──────────────────────────
  sifatAllah: [
    { no:1,  kelompok:"Nafsiyyah",   wajib:{latin:"Wujud",                        arab:"الوُجُوْدُ",                     arti:"Ada"},
                                      muhal:{latin:"'Adam",                        arab:"العَدَمُ",                       arti:"Tidak ada"} },
    { no:2,  kelompok:"Salbiyyah",   wajib:{latin:"Qidam",                        arab:"القِدَمُ",                       arti:"Terdahulu, tidak bermula"},
                                      muhal:{latin:"Huduts",                       arab:"الحُدُوْثُ",                     arti:"Baru, bermula"} },
    { no:3,  kelompok:"Salbiyyah",   wajib:{latin:"Baqa'",                        arab:"البَقَاءُ",                      arti:"Kekal"},
                                      muhal:{latin:"Fana'",                        arab:"الفَنَاءُ",                      arti:"Binasa"} },
    { no:4,  kelompok:"Salbiyyah",   wajib:{latin:"Mukhalafatuhu lil hawadits",   arab:"مُخَالَفَتُهُ تَعَالَى لِلْحَوَادِثِ",   arti:"Berbeda dengan makhluk"},
                                      muhal:{latin:"Mumathalatuhu lil hawadits",  arab:"مُمَاثَلَتُهُ تَعَالَى لِلْحَوَادِثِ",  arti:"Menyerupai makhluk"} },
    { no:5,  kelompok:"Salbiyyah",   wajib:{latin:"Qiyamuhu binafsihi",           arab:"قِيَامُهُ تَعَالَى بِنَفْسِهِ",          arti:"Berdiri sendiri"},
                                      muhal:{latin:"Ihtiyajuhu lighairihi",       arab:"اِحْتِيَاجُهُ تَعَالَى لِغَيْرِهِ",     arti:"Membutuhkan yang lain"} },
    { no:6,  kelompok:"Salbiyyah",   wajib:{latin:"Wahdaniyyah",                  arab:"الوَحْدَانِيَّةُ",                arti:"Esa"},
                                      muhal:{latin:"Ta'addud",                    arab:"التَّعَدُّدُ",                    arti:"Berbilang"} },
    { no:7,  kelompok:"Ma'ani",      wajib:{latin:"Qudrat",                       arab:"القُدْرَةُ",                     arti:"Berkuasa"},
                                      muhal:{latin:"'Ajz",                        arab:"العَجْزُ",                       arti:"Lemah"} },
    { no:8,  kelompok:"Ma'ani",      wajib:{latin:"Iradat",                       arab:"الإِرَادَةُ",                    arti:"Berkehendak"},
                                      muhal:{latin:"Karahah",                     arab:"الكَرَاهَةُ",                    arti:"Terpaksa"} },
    { no:9,  kelompok:"Ma'ani",      wajib:{latin:"'Ilmu",                        arab:"العِلْمُ",                       arti:"Mengetahui"},
                                      muhal:{latin:"Jahl",                        arab:"الجَهْلُ",                       arti:"Bodoh"} },
    { no:10, kelompok:"Ma'ani",      wajib:{latin:"Hayat",                        arab:"الحَيَاةُ",                      arti:"Hidup"},
                                      muhal:{latin:"Maut",                        arab:"المَوْتُ",                       arti:"Mati"} },
    { no:11, kelompok:"Ma'ani",      wajib:{latin:"Sama'",                        arab:"السَّمْعُ",                      arti:"Mendengar"},
                                      muhal:{latin:"Shamam",                      arab:"الصَّمَمُ",                      arti:"Tuli"} },
    { no:12, kelompok:"Ma'ani",      wajib:{latin:"Bashar",                       arab:"البَصَرُ",                       arti:"Melihat"},
                                      muhal:{latin:"'Umyu",                        arab:"العَمَى",                        arti:"Buta"} },
    { no:13, kelompok:"Ma'ani",      wajib:{latin:"Kalam",                        arab:"الكَلَامُ",                      arti:"Berfirman"},
                                      muhal:{latin:"Bukm",                        arab:"البُكْمُ",                       arti:"Bisu"} },
    { no:14, kelompok:"Ma'nawiyyah", wajib:{latin:"Kaunuhu Qadiran",              arab:"كَوْنُهُ قَادِرًا",               arti:"Keadaan-Nya berkuasa"},
                                      muhal:{latin:"Kaunuhu 'Ajizan",            arab:"كَوْنُهُ عَاجِزًا",               arti:"Keadaan-Nya lemah"} },
    { no:15, kelompok:"Ma'nawiyyah", wajib:{latin:"Kaunuhu Muridan",              arab:"كَوْنُهُ مُرِيْدًا",              arti:"Keadaan-Nya berkehendak"},
                                      muhal:{latin:"Kaunuhu Karihan",            arab:"كَوْنُهُ كَارِهًا",               arti:"Keadaan-Nya terpaksa"} },
    { no:16, kelompok:"Ma'nawiyyah", wajib:{latin:"Kaunuhu 'Aliman",              arab:"كَوْنُهُ عَالِمًا",               arti:"Keadaan-Nya mengetahui"},
                                      muhal:{latin:"Kaunuhu Jahilan",            arab:"كَوْنُهُ جَاهِلًا",               arti:"Keadaan-Nya bodoh"} },
    { no:17, kelompok:"Ma'nawiyyah", wajib:{latin:"Kaunuhu Hayyan",               arab:"كَوْنُهُ حَيًّا",                 arti:"Keadaan-Nya hidup"},
                                      muhal:{latin:"Kaunuhu Mayyitan",           arab:"كَوْنُهُ مَيِّتًا",               arti:"Keadaan-Nya mati"} },
    { no:18, kelompok:"Ma'nawiyyah", wajib:{latin:"Kaunuhu Sami'an",              arab:"كَوْنُهُ سَمِيْعًا",              arti:"Keadaan-Nya mendengar"},
                                      muhal:{latin:"Kaunuhu Ashamma",            arab:"كَوْنُهُ أَصَمَّ",                arti:"Keadaan-Nya tuli"} },
    { no:19, kelompok:"Ma'nawiyyah", wajib:{latin:"Kaunuhu Bashiran",             arab:"كَوْنُهُ بَصِيْرًا",              arti:"Keadaan-Nya melihat"},
                                      muhal:{latin:"Kaunuhu A'ma",               arab:"كَوْنُهُ أَعْمَى",                arti:"Keadaan-Nya buta"} },
    { no:20, kelompok:"Ma'nawiyyah", wajib:{latin:"Kaunuhu Mutakalliman",         arab:"كَوْنُهُ مُتَكَلِّمًا",            arti:"Keadaan-Nya berfirman"},
                                      muhal:{latin:"Kaunuhu Abkam",              arab:"كَوْنُهُ أَبْكَمَ",                arti:"Keadaan-Nya bisu"} }
  ],

  // ── Sifat Jaiz Allah ──────────────────────────────────────
  jaizAllah: {
    latin: "Fi'lu kulli mumkinin aw tarkuhu",
    arab: "فِعْلُ كُلِّ مُمْكِنٍ أَوْ تَرْكُهُ",
    arti: "Boleh bagi Allah mengerjakan atau meninggalkan segala sesuatu yang mungkin terjadi."
  },

  // ── Sifat Rasul ───────────────────────────────────────────
  sifatRasul: {
    wajib: [
      { no:1, latin:"Shidq",    arab:"الصِّدْقُ",    arti:"Benar dan jujur, mustahil berdusta." },
      { no:2, latin:"Amanah",   arab:"الأَمَانَةُ",   arti:"Terpercaya dan terjaga dari maksiat." },
      { no:3, latin:"Tabligh",  arab:"التَّبْلِيْغُ",  arti:"Menyampaikan seluruh wahyu dari Allah." },
      { no:4, latin:"Fathanah", arab:"الفَطَانَةُ",   arti:"Cerdas dan bijaksana." }
    ],
    muhal: [
      { no:1, latin:"Kidzb",    arab:"الكَذِبُ",     arti:"Dusta / bohong",          pasangan:"Shidq" },
      { no:2, latin:"Khianat",  arab:"الخِيَانَةُ",   arti:"Berkhianat",              pasangan:"Amanah" },
      { no:3, latin:"Kitman",   arab:"الكِتْمَانُ",   arti:"Menyembunyikan wahyu",   pasangan:"Tabligh" },
      { no:4, latin:"Baladah",  arab:"البَلَادَةُ",   arti:"Bodoh / lalai",           pasangan:"Fathanah" }
    ],
    jaiz: {
      latin: "'Aradhul basyariyyah",
      arab: "الأَعْرَاضُ البَشَرِيَّةُ",
      arti: "Sifat kemanusiaan biasa yang tidak mengurangi derajat luhur kenabian, seperti makan, minum, tidur, beristri, sakit ringan, dan berdagang."
    }
  },

  // ── Ta'lim Muta'allim ─────────────────────────────────────
  talimMutaallim: {
    info: {
      judul:        "Ta'lim al-Muta'allim Thariq at-Ta'allum",
      judulArab:    "تَعْلِيْمُ المُتَعَلِّمِ طَرِيْقَ التَّعَلُّمِ",
      artiJudul:    "Pengajaran bagi Penuntut Ilmu tentang Metode Belajar yang Benar",
      pengarang:    "Syekh Burhanuddin az-Zarnuji",
      pengarangArab: "بُرْهَانُ الدِّيْنِ الزَّرْنُوْجِي",
      masaHidup:    "Ulama abad ke-6 / ke-7 Hijriah (Turkistan)",
      tujuan:       "Banyak santri belajar tapi ilmunya kurang bermanfaat atau sulit diamalkan karena salah jalan/metode dan meninggalkan adab. Kitab ini ditulis untuk meluruskan hal itu."
    },

    syaratIlmu: [
      { no:1, latin:"Dzaka'",           arab:"ذَكَاء",          arti:"Kecerdasan (mau berpikir, paham, dan melatih akal)" },
      { no:2, latin:"Hirsh",            arab:"حِرْص",           arti:"Kemauan keras & semangat pantang kendur" },
      { no:3, latin:"Ijtihad",          arab:"اِجْتِهَاد",       arti:"Kesungguhan & ketekunan nyata dalam belajar" },
      { no:4, latin:"Bulghah",          arab:"بُلْغَة",          arti:"Bekal / biaya hidup yang mencukupi selama menuntut ilmu" },
      { no:5, latin:"Shuhbat Ustadz",   arab:"صُحْبَةُ أُسْتَاذ", arti:"Mendapat bimbingan guru secara langsung (talaqqi)" },
      { no:6, latin:"Thulu Zaman",      arab:"طُوْلُ زَمَان",     arti:"Membutuhkan waktu yang lama (sabar dan tidak terburu-buru)" }
    ],

    pasal: [
      {
        no: 1,
        judulArab: "فِي مَاهِيَّةِ العِلْمِ وَالفِقْهِ وَفَضْلِهِ",
        judul: "Hakikat Ilmu, Fiqih, dan Keutamaannya",
        ringkasan: "Kewajiban menuntut ilmu itu tidak meliputi semua ilmu, melainkan yang paling wajib adalah 'Ilmu Hal' (ilmu tentang hal/keadaan yang wajib diamalkan saat itu juga).",
        poinPenting: [
          "<strong>Ilmu Hal (Fardhu 'Ain):</strong> Setiap muslim wajib mempelajari ilmu ibadah yang harus dikerjakannya setiap hari, seperti shalat, wudhu, puasa, dan pokok akidah/tauhid.",
          "<strong>Fardhu Kifayah:</strong> Ilmu yang cukup jika ada sebagian orang yang mempelajarinya (misal: ilmu kedokteran, hisab/astronomi, rincian hukum waris).",
          "<strong>Keutamaan Ilmu:</strong> Ilmu adalah keistimewaan manusia yang membedakannya dari hewan. Karena ilmu pulalah Allah memerintahkan para malaikat bersujud memuliakan Nabi Adam 'alaihissalam.",
          "<strong>Ilmu Hati:</strong> Wajib juga mempelajari ilmu akhlak hati seperti tawakal, ikhlas, sabar, serta menjauhi takabbur (sombong), kikir, hasad (iri), dan riya'."
        ],
        kutipan: "طلب العلم فريضة على كل مسلم ومسلمة — 'Menuntut ilmu itu wajib bagi setiap muslim laki-laki dan muslim perempuan.'"
      },
      {
        no: 2,
        judulArab: "فِي النِّيَّةِ فِي حَالِ التَّعَلُّمِ",
        judul: "Niat dalam Belajar",
        ringkasan: "Niat adalah pangkal keberkahan. Tanpa niat yang lurus, bertambahnya ilmu justru bisa membawa celaka dan kesombongan.",
        poinPenting: [
          "<strong>Niat yang Wajib Dipasang:</strong><br>1. Mengharap ridha Allah SWT.<br>2. Mencari kebahagiaan negeri akhirat.<br>3. Menghilangkan kebodohan dari diri sendiri, lalu dari orang lain.<br>4. Menghidupkan syiar agama Islam.<br>5. Mensyukuri nikmat akal dan kesehatan.",
          "<strong>Niat yang Terlarang (Bahaya):</strong> Belajar demi dipuji orang, mencari popularitas, mengumpulkan harta dunia, atau menyombongkan diri di hadapan teman.",
          "<strong>Boleh mencari kedudukan?</strong> Boleh, tetapi HANYA jika niatnya untuk menegakkan kebenaran, menolong agama, dan amar ma'ruf nahi munkar, bukan untuk nafsu pribadi."
        ],
        kutipan: "كم من عمل يتصور بصورة أعمال الدنيا ويصير من أعمال الآخرة بحسن النية — 'Berapa banyak amal yang tampak seperti perkara dunia, namun menjadi amal akhirat karena niat yang baik.'"
      },
      {
        no: 3,
        judulArab: "فِي اخْتِيَارِ العِلْمِ وَالأُسْتَاذِ وَالشَّرِيْكِ وَالثَّبَاتِ",
        judul: "Memilih Ilmu, Guru, Teman, dan Keteguhan (Tsabat)",
        ringkasan: "Santri harus cermat memilih apa yang dipelajari, kepada siapa berguru, siapa teman bergaulnya, dan harus teguh tidak mudah gonta-ganti.",
        poinPenting: [
          "<strong>Kriteria Memilih Guru (3 Syarat):</strong><br>1. <em>Al-A'lam</em> (الأَعْلَم): Paling berilmu/ahli.<br>2. <em>Al-Awro'</em> (الأَوْرَع): Paling wara' (sangat menjaga diri dari dosa & syubhat).<br>3. <em>Al-Asann</em> (الأَسَنّ): Lebih tua/matang pengalamannya dan sabar membimbing.",
          "<strong>Kriteria Memilih Teman:</strong> Pilih teman yang rajin, wara', istiqamah, suka menasihati kebaikan. Jauhi teman pemalas, suka banyak bicara sia-sia, perusak, dan tukang fitnah.",
          "<strong>Keteguhan (Tsabat):</strong> Bersabar menuntaskan satu kitab sampai khatam sebelum pindah ke kitab lain; dan bertahan pada satu guru/pondok sebelum pindah.",
          "<strong>Musyawarah:</strong> Jangan terburu-buru mengambil keputusan penting tanpa minta pertimbangan guru atau orang alim."
        ],
        kutipan: "Syair Ali bin Abi Thalib: ألا لا تنال العلم إلا بستة... (Ingatlah, engkau tidak akan memperoleh ilmu kecuali dengan 6 perkara: Dzaka', Hirsh, Ijtihad, Bulghah, Shuhbat Ustadz, dan Thulu Zaman)."
      },
      {
        no: 4,
        judulArab: "فِي تَعْظِيْمِ العِلْمِ وَأَهْلِهِ",
        judul: "Memuliakan Ilmu, Guru, dan Kitab",
        ringkasan: "Penuntut ilmu tidak akan meraih ilmu yang berkah dan bermanfaat kecuali dengan memuliakan ilmu, guru yang mengajar, dan kitab yang dibaca.",
        poinPenting: [
          "<strong>Kaidah Emas:</strong> <em>'Seseorang tidak akan sampai pada cita-cita kecuali dengan rasa hormat (ta'dzim), dan tidak akan tersungkur gagal kecuali karena meremehkan rasa hormat.'</em>",
          "<strong>Adab terhadap Guru:</strong><br>• Tidak berjalan di depan guru.<br>• Tidak duduk di tempat duduk guru.<br>• Tidak memulai bicara kecuali diberi izin guru.<br>• Tidak banyak bicara di depan guru.<br>• Tidak bertanya saat guru sedang lelah atau sibuk.<br>• Tidak mengetuk pintu rumah guru secara mendesak, tapi sabar menunggu sampai guru keluar.",
          "<strong>Adab terhadap Kitab:</strong><br>• Tidak memegang kitab kecuali dalam keadaan suci (punya wudhu).<br>• Tidak meletakkan benda apapun di atas kitab (bahkan pena sekalipun).<br>• Meletakkan kitab di tempat yang bersih dan tinggi.<br>• Menulis catatan dengan rapi dan jelas, jangan terlalu kecil sampai sulit dibaca."
        ],
        kutipan: "Sayyidina Ali: 'Aku adalah hamba sahaya bagi orang yang mengajariku walau hanya satu huruf; terserah padanya apakah ingin menjualku, memerdekakanku, atau tetap menjadikanku pelayannya.'"
      },
      {
        no: 5,
        judulArab: "فِي الجِدِّ وَالمُوَاظَبَةِ وَالهِمَّةِ",
        judul: "Kesungguhan, Kontinuitas (Istiqamah), dan Cita-cita Luhur",
        ringkasan: "Kecerdasan tanpa kesungguhan dan kontinuitas tidak akan menghasilkan apa-apa. Cita-cita yang tinggi mendorong santri untuk terus berusaha.",
        poinPenting: [
          "<strong>Kunci Sukses:</strong> Siapa yang bersungguh-sungguh mencari sesuatu, pasti ia akan menemukannya (<em>Man jadda wajada</em>).",
          "<strong>3 Pilar Kesungguhan:</strong> Kesungguhan murid yang gigih, kesungguhan guru yang ikhlas membimbing, dan doa/dukungan orang tua di rumah.",
          "<strong>Waktu Emas Belajar:</strong><br>• Waktu sahur (sepertiga malam terakhir, saat suasana sunyi dan diberkahi).<br>• Waktu di antara Maghrib dan Isya.",
          "<strong>Mengatur Pola Makan:</strong> Kurangi makan berlebih. Perut yang kekenyangan menyebabkan kantuk, badan malas, pikiran tumpul, dan menyia-nyiakan waktu belajar."
        ],
        kutipan: "بقدر ما تتعنى تنال ما تتمنى — 'Seberapa besar kepayahanmu dalam berusaha, sebesar itulah engkau akan meraih apa yang kau cita-citakan.'"
      },
      {
        no: 6,
        judulArab: "فِي بِدَايَةِ السَّبْقِ وَقَدْرِهِ وَتَرْتِيْبِهِ",
        judul: "Permulaan Belajar, Ukuran Porsi, dan Urutan",
        ringkasan: "Belajar harus dimulai dengan porsi sedikit yang dikuasai tuntas, lalu bertahap meningkat, dan mengulang secara teratur.",
        poinPenting: [
          "<strong>Hari Mulai Belajar:</strong> Disukai memulai pelajaran baru pada <strong>hari Rabu</strong>, karena hadits dan kebiasaan ulama bahwa tidak ada perkara yang dimulai pada hari Rabu melainkan Allah akan menyempurnakannya.",
          "<strong>Ukuran Porsi (Qadrus Sabaq):</strong> Santri pemula sebaiknya mengambil porsi materi yang sekiranya mampu diulang 2 kali lalu langsung dipahami dengan baik. Jangan serakah mengambil terlalu banyak materi di awal karena akan cepat bosan dan bingung.",
          "<strong>Metode Mengulang (Mudzakarah):</strong> Pelajaran kemarin diulang 5 kali, pelajaran hari sebelumnya 4 kali, terus sampai mantap. Jangan mencatat hal yang belum dipahami."
        ],
        kutipan: "سبق حرفين خير من استماع وقرين — 'Memahami dua huruf pelajaran lebih baik daripada mendengar dua pikul buku tanpa pemahaman.'"
      },
      {
        no: 7,
        judulArab: "فِي التَّوَكُّلِ",
        judul: "Tawakal kepada Allah",
        ringkasan: "Penuntut ilmu harus pasrah dan bertawakal kepada Allah dalam urusan rezeki, jangan sampai pikiran tersita memikirkan urusan nafkah duniawi.",
        poinPenting: [
          "<strong>Fokus Belajar:</strong> Hati yang cemas memikirkan makanan, pakaian, atau uang akan sulit menyerap ilmu. Serahkan urusan rezeki kepada Sang Maha Pemberi Rezeki.",
          "<strong>Jaminan Allah:</strong> Siapa yang bersungguh-sungguh mendalami agama Allah, maka Allah akan mencukupi segala kebutuhannya dan memberi rezeki dari jalan yang tidak disangka-sangka.",
          "<strong>Mengurangi Urusan Duniawi:</strong> Sebisa mungkin kurangi kesibukan yang tidak penting di luar belajar dan ibadah."
        ],
        kutipan: "من تفقه في دين الله كفاه الله همه ورزقه من حيث لا يحتسب — 'Barang siapa mendalami agama Allah, Allah akan mencukupi kegelisahannya dan memberinya rezeki dari arah yang tak disangka-sangka.'"
      },
      {
        no: 8,
        judulArab: "فِي وَقْتِ التَّحْصِيْلِ",
        judul: "Waktu dan Masa untuk Menuntut Ilmu",
        ringkasan: "Masa belajar itu sepanjang hayat, dan waktu harian terbaik harus dimaksimalkan untuk pelajaran yang membutuhkan konsentrasi tinggi.",
        poinPenting: [
          "<strong>Masa Belajar:</strong> Tidak ada kata terlambat atau usia pensiun dalam menuntut ilmu. Menuntut ilmu itu dari buaian hingga liang lahat (<em>Minal mahdi ilal lahdi</em>).",
          "<strong>Masa Muda:</strong> Masa muda adalah masa keemasan untuk menghafal dan belajar karena tanggungan hidup masih sedikit.",
          "<strong>Waktu-Waktu Utama Harian:</strong><br>1. Waktu Sahur (sebelum fajar).<br>2. Waktu dini hari & pagi setelah Subuh.<br>3. Waktu antara Maghrib dan Isya.",
          "<strong>Mengatasi Kejenuhan:</strong> Jika jenuh dengan satu mata pelajaran, berpindahlah membaca ilmu lain atau beristirahat sejenak untuk menyegarkan pikiran."
        ],
        kutipan: "الوقت كالسيف إن لم تقطعه قطعك — 'Waktu itu bagaikan pedang, jika engkau tidak menebaskannya dengan baik, dialah yang akan menebasmu.'"
      },
      {
        no: 9,
        judulArab: "فِي الشَّفَقَةِ وَالنَّصِيْحَةِ",
        judul: "Kasih Sayang dan Saling Menasihati",
        ringkasan: "Penuntut ilmu harus berhati bersih, menyayangi teman seperjuangan, suka berbagi ilmu, dan menjauhi iri dengki.",
        poinPenting: [
          "<strong>Berbagi Faedah:</strong> Jangan pelit ilmu. Mengajarkan ilmu kepada teman yang belum paham justru akan semakin menguatkan pemahaman sendiri.",
          "<strong>Bahaya Hasad (Iri Dengki):</strong> Dengki kepada kepintaran teman tidak akan membuatmu lebih pintar, melainkan merusak pahala seperti api melahap kayu bakar.",
          "<strong>Hindari Debat Kusir:</strong> Jangan berdebat hanya demi gengsi atau ingin menjatuhkan teman di depan orang lain. Debat kusir menghilangkan berkah ilmu dan menyuburkan bibit permusuhan."
        ],
        kutipan: "إياكم والحسد فإن الحسد يأكل الحسنات كما تأكل النار الحطب — 'Jauhilah dengki, karena sesungguhnya dengki itu memakan kebaikan sebagaimana api memakan kayu bakar.'"
      },
      {
        no: 10,
        judulArab: "فِي الاسْتِفَادَةِ",
        judul: "Mengambil Faedah Ilmu (Istifadah)",
        ringkasan: "Santri harus siap mengambil faedah ilmu setiap saat dan di manapun, serta selalu mencatat hal-hal baru yang bermanfaat.",
        poinPenting: [
          "<strong>Selalu Membawa Alat Tulis:</strong> Santri sejati selalu menyiapkan pena dan buku catatan kecil (<em>Al-Habru wal Qirthas</em>) ke manapun pergi.",
          "<strong>Catat yang Didengar:</strong> Hafalan manusia bisa lupa, tetapi catatan tertulis akan abadi. Tulis setiap ada keterangan hikmah atau faidah dari guru.",
          "<strong>Tidak Malu Bertanya:</strong> Siapa yang malu bertanya karena gengsi, ilmunya akan sempit. Ambil hikmah dan kebenaran dari siapapun datangnya, walau dari orang yang lebih muda."
        ],
        kutipan: "العلم صيد والكتابة قيده... — 'Ilmu itu ibarat buruan liar, dan tulisan adalah tali pengikatnya. Ikatlah buruanmu dengan tali yang kuat!'"
      },
      {
        no: 11,
        judulArab: "فِي الوَرَعِ فِي حَالِ التَّعَلُّمِ",
        judul: "Wara' (Menjaga Diri) Saat Belajar",
        ringkasan: "Wara' adalah menjauhkan diri dari perkara haram dan syubhat. Semakin wara' seorang santri, semakin berkah dan cepat ilmunya berkembang.",
        poinPenting: [
          "<strong>Menjaga Makanan:</strong> Makanan yang syubhat atau haram akan mengeraskan hati, mengaburkan daya ingat, dan membuat badan malas beribadah.",
          "<strong>Menjaga Pandangan & Ucapan:</strong> Jauhi ghibah (menggunjing keburukan orang lain), hindari nongkrong tanpa faedah, dan jangan banyak bicara kotor/sia-sia.",
          "<strong>Adab Fisik dalam Belajar:</strong><br>• Biasakan selalu dalam kondisi berwudhu (suci).<br>• Menghadap arah kiblat saat mengaji atau menghafal.<br>• Memulai dan mengakhiri belajar dengan doa."
        ],
        kutipan: "من لم يتورع في تعلمه ابتلاه الله بإحدى ثلاث: إما أن يميته في شبابه، أو يوقعه في الرساتيق، أو يبتليه بخدمة السلطان — 'Barang siapa yang tidak wara' dalam belajarnya, Allah akan mengujinya dengan salah satu dari 3 hal: wafat di usia muda, ditempatkan di pelosok terpencil tanpa murid, atau diuji menjadi pelayan penguasa.'"
      },
      {
        no: 12,
        judulArab: "فِيْمَا يُوْرِثُ الحِفْظَ وَفِيْمَا يُوْرِثُ النِّسْيَانَ",
        judul: "Penyebab Hafalan Kuat dan Penyebab Sering Lupa",
        ringkasan: "Daya ingat dipengaruhi oleh kebiasaan ruhani dan jasmani. Maksiat adalah racun terbesar bagi hafalan ilmu agama.",
        poinPenting: [
          "<strong>Penyebab Hafalan Kuat:</strong><br>1. Kesungguhan dan mengulang pelajaran terus-menerus.<br>2. Menyedikitkan makan dan tidur.<br>3. Mendirikan shalat malam (Tahajjud).<br>4. Membaca Al-Qur'an secara tartil sambil melihat mushaf.<br>5. Bersiwak, minum madu, dan memakan kismis merah.",
          "<strong>Penyebab Cepat Lupa:</strong><br>1. <strong>Banyak maksiat dan dosa</strong> (sebagaimana syair Imam Syafi'i kepada gurunya Imam Waki').<br>2. Terlalu banyak pikiran dan resah soal urusan harta duniawi.<br>3. Kebiasaan makan yang jorok dan berlebihan.<br>4. Membuang kutu hidup-hidup atau membaca tulisan batu nisan (makruh)."
        ],
        kutipan: "Syair Imam Syafi'i: شكوت إلى وكيع سوء حفظي... فأنشدني إلى ترك المعاصي... وأخبرني بأن العلم نور... ونور الله لا يهدى لعاصي ('Aku mengadu kepada Imam Waki' tentang buruknya hafalanku. Beliau menasihatiku agar meninggalkan maksiat, dan memberitahuku bahwa ilmu itu adalah cahaya, dan cahaya Allah tidak akan diberikan kepada pelaku maksiat')."
      },
      {
        no: 13,
        judulArab: "فِيْمَا يَجْلِبُ الرِّزْقَ وَمَا يَمْنَعُهُ وَمَا يَزِيْدُ فِي العُمُرِ وَمَا يَنْقُصُهُ",
        judul: "Penyebab Rezeki Lancar, Berkah Umur, dan Sebaliknya",
        ringkasan: "Rezeki dan umur ada dalam takdir Allah, namun Allah menetapkan sebab-sebab amal kebaikan yang meluaskan rezeki dan memberkahi umur santri.",
        poinPenting: [
          "<strong>Penyebab Rezeki Lancar & Berkah:</strong><br>• Menjaga shalat fardhu secara berjamaah dan shalat Dhuha.<br>• Membaca Surat Al-Waqi'ah dan Al-Mulk.<br>• Bangun pagi-pagi dan tidak tidur setelah Subuh.<br>• Menyambung silaturahmi dan berbuat baik kepada sesama.<br>• Berkata jujur, bertutur kata manis, dan menyapu halaman rumah.",
          "<strong>Penghalang Rezeki:</strong> Tidur telanjang, tidur di pagi hari, makan dalam keadaan junub, menyapu lantai dengan kain, melalaikan shalat, berkata dusta.",
          "<strong>Penambah & Pemberkah Umur:</strong><br>• Berbakti kepada kedua orang tua (<em>Birrul Walidain</em>).<br>• Menyambung tali silaturahmi.<br>• Menjauhi perbuatan zhalim dan tidak menyakiti orang lain."
        ],
        kutipan: "لا يرد القدر إلا الدعاء، ولا يزيد في العمر إلا البر — 'Tidak ada yang menolak takdir selain doa, dan tidak ada yang menambah (memberkahi) umur selain amal kebajikan (bakti).'"
      }
    ],

    // ── Bank Soal Kuis Ta'lim Muta'allim ─────────────────────
    kuis: [
      {
        id: 1,
        pertanyaan: "Pengarang kitab <em>Ta'lim al-Muta'allim</em> adalah…",
        opsi: [
          { text: "Syekh Burhanuddin az-Zarnuji", benar: true },
          { text: "Imam Ibnu Hajar al-Asqalani", benar: false },
          { text: "Imam An-Nawawi", benar: false },
          { text: "Syekh Ahmad Marzuqi", benar: false }
        ],
        jawabanBenar: { text: "Syekh Burhanuddin az-Zarnuji" },
        penjelasan: "Kitab Ta'lim al-Muta'allim Thariq at-Ta'allum ditulis oleh Syekh Burhanuddin az-Zarnuji (ulama asal kota Zarnuj, wilayah Turkistan)."
      },
      {
        id: 2,
        pertanyaan: "Menurut Pasal 1, ilmu yang hukumnya <strong>Fardhu 'Ain</strong> dipelajari setiap muslim adalah…",
        opsi: [
          { text: "Ilmu Hal (ilmu tentang ibadah yang sedang/akan diamalkan saat itu)", benar: true },
          { text: "Ilmu Kedokteran", benar: false },
          { text: "Ilmu Hisab dan Falak", benar: false },
          { text: "Ilmu Tata Bahasa Arab tingkat tinggi", benar: false }
        ],
        jawabanBenar: { text: "Ilmu Hal (ilmu tentang ibadah yang sedang/akan diamalkan saat itu)" },
        penjelasan: "Ilmu Hal adalah ilmu tentang hal-ihwal kewajiban agama yang harus diamalkan sehari-hari (shalat, puasa, tauhid, halal-haram)."
      },
      {
        id: 3,
        pertanyaan: "Berikut ini niat belajar yang <strong>dilarang</strong> dalam menuntut ilmu adalah…",
        opsi: [
          { text: "Mencari pujian manusia dan kedudukan harta duniawi", benar: true },
          { text: "Mengharap ridha Allah SWT", benar: false },
          { text: "Menghilangkan kebodohan dari diri sendiri", benar: false },
          { text: "Menghidupkan syiar agama Islam", benar: false }
        ],
        jawabanBenar: { text: "Mencari pujian manusia dan kedudukan harta duniawi" },
        penjelasan: "Niat menuntut ilmu harus ikhlas lillahi ta'ala. Belajar demi mencari pujian, popularitas, atau harta duniawi adalah tercela."
      },
      {
        id: 4,
        pertanyaan: "Tiga kriteria utama dalam memilih guru menurut Pasal 3 adalah…",
        opsi: [
          { text: "Al-A'lam (paling berilmu), Al-Awro' (paling wara'), Al-Asann (lebih tua/berpengalaman)", benar: true },
          { text: "Paling kaya, paling terkenal, dan punya banyak pengikut", benar: false },
          { text: "Berasal dari kota besar, bersuara lantang, dan muda belia", benar: false },
          { text: "Suka bercanda, mudah meluluskan, dan santai", benar: false }
        ],
        jawabanBenar: { text: "Al-A'lam (paling berilmu), Al-Awro' (paling wara'), Al-Asann (lebih tua/berpengalaman)" },
        penjelasan: "Az-Zarnuji mencontohkan Abu Hanifah yang memilih berguru kepada Hammad bin Abi Sulaiman karena beliau Al-A'lam, Al-Awro', dan Al-Asann."
      },
      {
        id: 5,
        pertanyaan: "Syair Imam Syafi'i / Sayyidina Ali menyebutkan ada <strong>6 syarat</strong> mendapat ilmu. Yang <em>bukan</em> termasuk adalah…",
        opsi: [
          { text: "Ghurur (merasa paling pintar)", benar: true },
          { text: "Dzaka' (kecerdasan) & Hirsh (kemauan keras)", benar: false },
          { text: "Bulghah (bekal/biaya) & Ijtihad (sungguh-sungguh)", benar: false },
          { text: "Shuhbat Ustadz (bimbingan guru) & Thulu Zaman (waktu lama)", benar: false }
        ],
        jawabanBenar: { text: "Ghurur (merasa paling pintar)" },
        penjelasan: "Enam syarat ilmu adalah: Dzaka', Hirsh, Ijtihad, Bulghah, Shuhbat Ustadz, dan Thulu Zaman. Sombong/ghurur justru menghalangi ilmu."
      },
      {
        id: 6,
        pertanyaan: "Apa adab yang benar saat memperlakukan kitab/buku pelajaran?",
        opsi: [
          { text: "Memegang dalam keadaan suci dan tidak menaruh benda apapun di atasnya", benar: true },
          { text: "Menaruh bolpoin dan gelas air di atas kitab agar tidak terbang", benar: false },
          { text: "Membawa kitab tanpa wudhu dan melipat halamannya sembarangan", benar: false },
          { text: "Menaruh kitab di lantai dekat kaki", benar: false }
        ],
        jawabanBenar: { text: "Memegang dalam keadaan suci dan tidak menaruh benda apapun di atasnya" },
        penjelasan: "Termasuk memuliakan ilmu adalah memegang kitab dalam keadaan suci berwudhu dan tidak meletakkan apapun di atas kitab."
      },
      {
        id: 7,
        pertanyaan: "Menurut hadits dan tradisi para ulama di Pasal 6, hari yang disunnahkan untuk <strong>memulai</strong> pelajaran baru adalah…",
        opsi: [
          { text: "Hari Rabu", benar: true },
          { text: "Hari Senin", benar: false },
          { text: "Hari Jumat", benar: false },
          { text: "Hari Sabtu", benar: false }
        ],
        jawabanBenar: { text: "Hari Rabu" },
        penjelasan: "Ulama menganjurkan memulai pelajaran di hari Rabu karena segala perkara baik yang dimulai di hari Rabu niscaya disempurnakan oleh Allah."
      },
      {
        id: 8,
        pertanyaan: "Dua waktu harian yang paling berkah dan utama untuk belajar serta menghafal adalah…",
        opsi: [
          { text: "Waktu sahur (sepertiga malam) dan antara Maghrib–Isya", benar: true },
          { text: "Tepat tengah hari saat terik matahari", benar: false },
          { text: "Tengah malam buta sambil makan camilan berat", benar: false },
          { text: "Setelah makan siang saat kenyang", benar: false }
        ],
        jawabanBenar: { text: "Waktu sahur (sepertiga malam) dan antara Maghrib–Isya" },
        penjelasan: "Waktu sahur sangat tenang dan penuh rahmat, begitu pula waktu antara Maghrib dan Isya sangat dianjurkan untuk mudzakarah ilmu."
      },
      {
        id: 9,
        pertanyaan: "Mengapa santri dianjurkan untuk <strong>mengurangi porsi makan</strong>?",
        opsi: [
          { text: "Perut kenyang membuat malas, mengantuk, dan menumpulkan pikiran", benar: true },
          { text: "Supaya menghemat uang saku pesantren", benar: false },
          { text: "Karena santri dilarang makan enak selamanya", benar: false },
          { text: "Agar tubuh kurus dan lemas", benar: false }
        ],
        jawabanBenar: { text: "Perut kenyang membuat malas, mengantuk, dan menumpulkan pikiran" },
        penjelasan: "Kekenyangan adalah sumber malas, tidur berlebih, dan membuat otak tumpul. Kesungguhan belajar lahir dari hidup prihatin."
      },
      {
        id: 10,
        pertanyaan: "Arti slogan <em>'Al-Habru wal Qirthas'</em> (الحَبْرُ وَالقِرْطَاسُ) dalam Pasal 10 tentang mengambil faedah adalah…",
        opsi: [
          { text: "Tinta dan kertas (selalu membawa alat tulis untuk mencatat faedah ilmu)", benar: true },
          { text: "Meja dan kursi belajar", benar: false },
          { text: "Lampu penerang di malam hari", benar: false },
          { text: "Tas ransel santri", benar: false }
        ],
        jawabanBenar: { text: "Tinta dan kertas (selalu membawa alat tulis untuk mencatat faedah ilmu)" },
        penjelasan: "Santri sejati selalu mengantongi alat tulis dan kertas untuk mencatat mutiara ilmu kapanpun dan dimanapun ia dengar."
      },
      {
        id: 11,
        pertanyaan: "Nasihat Syekh Waki' kepada Imam Syafi'i saat mengeluhkan hafalannya adalah agar…",
        opsi: [
          { text: "Meninggalkan maksiat, karena ilmu adalah cahaya Allah yang suci", benar: true },
          { text: "Minum obat penambah kecerdasan buatan", benar: false },
          { text: "Tidur siang lebih lama setiap hari", benar: false },
          { text: "Pindah belajar ke guru lain yang lebih santai", benar: false }
        ],
        jawabanBenar: { text: "Meninggalkan maksiat, karena ilmu adalah cahaya Allah yang suci" },
        penjelasan: "Imam Syafi'i berkata: 'Syakautu ila Waki'in su-a hifzhi... fa-arsyadani ila tarkil ma'ashi...'. Maksiat adalah pemadam cahaya ilmu hafalan."
      },
      {
        id: 12,
        pertanyaan: "Berikut ini amalan yang dapat <strong>menguatkan hafalan</strong> menurut Pasal 12 adalah…",
        opsi: [
          { text: "Shalat malam, bersiwak, dan membaca Al-Qur'an sambil melihat mushaf", benar: true },
          { text: "Banyak makan gorengan dan tidur siang lama", benar: false },
          { text: "Menghabiskan waktu dengan main game di kamar", benar: false },
          { text: "Menatap tulisan di batu nisan kuburan", benar: false }
        ],
        jawabanBenar: { text: "Shalat malam, bersiwak, dan membaca Al-Qur'an sambil melihat mushaf" },
        penjelasan: "Membaca Al-Qur'an dengan melihat mushaf, bersiwak, shalat tahajjud, dan makan madu/kismis merah terbukti menguatkan daya ingat."
      },
      {
        id: 13,
        pertanyaan: "Amal ibadah yang sangat dianjurkan untuk <strong>memperpanjang dan memberkahi umur</strong> menurut Pasal 13 adalah…",
        opsi: [
          { text: "Berbakti kepada kedua orang tua (birrul walidain) dan silaturahmi", benar: true },
          { text: "Tidur setelah shalat Subuh", benar: false },
          { text: "Menyapu rumah pada malam hari", benar: false },
          { text: "Makan sambil berdiri", benar: false }
        ],
        jawabanBenar: { text: "Berbakti kepada kedua orang tua (birrul walidain) dan silaturahmi" },
        penjelasan: "Rasulullah SAW bersabda bahwa tidak ada yang dapat menambah/memberkahi umur selain kebajikan (termasuk birrul walidain dan silaturahmi)."
      },
      {
        id: 14,
        pertanyaan: "Bagaimana sikap seorang santri terhadap perbedaan pendapat atau saat berhadapan dengan teman?",
        opsi: [
          { text: "Penyayang, memberi nasihat dengan santun, dan menjauhi dengki serta debat kusir", benar: true },
          { text: "Suka berdebat untuk mempermalukan teman di depan umum", benar: false },
          { text: "Menyembunyikan catatan pelajaran agar teman tidak pintar", benar: false },
          { text: "Meremehkan teman yang pemahamannya lebih lambat", benar: false }
        ],
        jawabanBenar: { text: "Penyayang, memberi nasihat dengan santun, dan menjauhi dengki serta debat kusir" },
        penjelasan: "Pasal 9 mengajarkan cinta kasih dan nasihat tulus. Debat kusir dan iri hati hanya akan mencabut berkah ilmu dan memicu permusuhan."
      },
      {
        id: 15,
        pertanyaan: "Apa arti sifat <strong>Wara'</strong> bagi seorang penuntut ilmu?",
        opsi: [
          { text: "Berhati-hati menjaga diri dari perkara yang haram dan syubhat (meragukan)", benar: true },
          { text: "Selalu memakai pakaian yang mahal dan baru", benar: false },
          { text: "Takut berbicara di hadapan orang banyak", benar: false },
          { text: "Suka mengasingkan diri tanpa mau belajar", benar: false }
        ],
        jawabanBenar: { text: "Berhati-hati menjaga diri dari perkara yang haram dan syubhat (meragukan)" },
        penjelasan: "Wara' adalah sikap hati-hati menjaga kesucian makanan, ucapan, dan perbuatan dari yang haram dan syubhat agar hati tetap terang menerima ilmu."
      }
    ]
  }
};
