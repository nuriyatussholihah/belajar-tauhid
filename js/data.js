// ============================================================
// DATA KONTEN — Aqidatul Awam, Sifat Rasul, Ta'lim Muta'allim
// Semua isi disimpan di sini supaya mudah dikoreksi tanpa ubah kode.
// DRAF: belum dicocokkan dengan kitab di kelas.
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
                                      muhal:{latin:"'Umyu",                       arab:"العَمَى",                        arti:"Buta"} },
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
    arti: "Boleh bagi Allah mengerjakan atau meninggalkan segala yang mungkin"
  },

  // ── Sifat Rasul ───────────────────────────────────────────
  sifatRasul: {
    wajib: [
      { no:1, latin:"Shidq",    arab:"الصِّدْقُ",    arti:"Benar, jujur" },
      { no:2, latin:"Amanah",   arab:"الأَمَانَةُ",   arti:"Dapat dipercaya" },
      { no:3, latin:"Tabligh",  arab:"التَّبْلِيْغُ",  arti:"Menyampaikan wahyu" },
      { no:4, latin:"Fathanah", arab:"الفَطَانَةُ",   arti:"Cerdas" }
    ],
    muhal: [
      { no:1, latin:"Kidzb",    arab:"الكَذِبُ",     arti:"Dusta",                  pasangan:"Shidq" },
      { no:2, latin:"Khianat",  arab:"الخِيَانَةُ",   arti:"Khianat",                pasangan:"Amanah" },
      { no:3, latin:"Kitman",   arab:"الكِتْمَانُ",   arti:"Menyembunyikan wahyu",   pasangan:"Tabligh" },
      { no:4, latin:"Baladah",  arab:"البَلَادَةُ",   arti:"Bodoh",                  pasangan:"Fathanah" }
    ],
    jaiz: {
      latin: "'Aradhul basyariyyah",
      arab: "الأَعْرَاضُ البَشَرِيَّةُ",
      arti: "Sifat manusiawi yang tidak mengurangi derajat, misalnya makan, minum, sakit, dan menikah"
    }
  },

  // ── Ta'lim Muta'allim ─────────────────────────────────────
  talimMutaallim: {
    info: {
      judul:      "Ta'lim al-Muta'allim Thariq at-Ta'allum",
      judulArab:  "تَعْلِيْمُ المُتَعَلِّمِ طَرِيْقَ التَّعَلُّمِ",
      artiJudul:  "Pengajaran bagi penuntut ilmu tentang jalan belajar",
      pengarang:  "Syekh Burhanuddin az-Zarnuji",
      pengarangArab: "بُرْهَانُ الدِّيْنِ الزَّرْنُوْجِي",
      masaHidup:  "Sekitar abad ke-6 sampai ke-7 Hijriah"
    },
    pasal: [
      { no:1,  judulArab:"في ماهية العلم والفقه وفضله",           judul:"Hakikat ilmu, fiqih, dan keutamaannya",                             ringkasan:"Menuntut ilmu wajib bagi setiap muslim, terutama ilmu yang dibutuhkan untuk menjalankan agama sehari-hari." },
      { no:2,  judulArab:"في النية في حال التعلم",                judul:"Niat dalam belajar",                                               ringkasan:"Belajar untuk mencari ridha Allah, menghilangkan kebodohan dari diri dan orang lain, serta menghidupkan agama, bukan untuk harta atau kedudukan." },
      { no:3,  judulArab:"في اختيار العلم والأستاذ والشريك والثبات", judul:"Memilih ilmu, guru, teman, dan keteguhan",                          ringkasan:"Pilih ilmu yang paling dibutuhkan, guru yang alim dan wara', teman yang rajin dan lurus, lalu teguh dan sabar menjalaninya." },
      { no:4,  judulArab:"في تعظيم العلم وأهله",                  judul:"Memuliakan ilmu dan ahlinya",                                       ringkasan:"Menghormati guru dan kitab, tidak menyela atau meremehkan guru, dan menjaga adab terhadap kitab." },
      { no:5,  judulArab:"في الجد والمواظبة والهمة",               judul:"Kesungguhan, kontinuitas, dan cita-cita",                           ringkasan:"Belajar dengan sungguh-sungguh dan terus-menerus, jauh dari malas, dan punya cita-cita tinggi." },
      { no:6,  judulArab:"في بداية السبق وقدره وترتيبه",           judul:"Permulaan belajar, kadar, dan urutannya",                           ringkasan:"Mulai dari yang sedikit lalu bertambah, mengulang pelajaran, dan menyusun urutan belajar." },
      { no:7,  judulArab:"في التوكل",                             judul:"Tawakal",                                                          ringkasan:"Tidak risau soal rezeki ketika belajar, dan menyerahkan urusan kepada Allah." },
      { no:8,  judulArab:"في وقت التحصيل",                        judul:"Waktu belajar",                                                     ringkasan:"Belajar sepanjang usia, dan memanfaatkan waktu-waktu terbaik seperti akhir malam." },
      { no:9,  judulArab:"في الشفقة والنصيحة",                    judul:"Kasih sayang dan nasihat",                                          ringkasan:"Penuntut ilmu hendaknya penyayang, tidak dengki, dan menjauhi perdebatan yang tidak berguna." },
      { no:10, judulArab:"في الاستفادة",                          judul:"Mengambil faedah",                                                  ringkasan:"Memanfaatkan setiap kesempatan untuk mengambil faedah dan mencatatnya." },
      { no:11, judulArab:"في الورع في حال التعلم",                judul:"Wara' ketika belajar",                                              ringkasan:"Menjaga diri dari yang haram dan syubhat, dan menjauhi kebiasaan yang melemahkan belajar." },
      { no:12, judulArab:"فيما يورث الحفظ وما يورث النسيان",       judul:"Yang menyebabkan hafal dan lupa",                                   ringkasan:"Hafal karena sungguh-sungguh dan istiqamah, lupa karena maksiat dan sibuk urusan dunia." },
      { no:13, judulArab:"فيما يجلب الرزق وما يمنعه وما يزيد في العمر وما ينقصه", judul:"Yang mendatangkan dan menghalangi rezeki, menambah dan mengurangi umur", ringkasan:"Rezeki dan umur dipengaruhi amal baik dan buruk, seperti silaturahmi, sedekah, dan maksiat." }
    ],
    syaratIlmu: [
      { no:1, latin:"Dzaka'",           arab:"ذَكَاء",          arti:"Kecerdasan" },
      { no:2, latin:"Hirsh",            arab:"حِرْص",           arti:"Semangat tinggi" },
      { no:3, latin:"Ijtihad",          arab:"اِجْتِهَاد",       arti:"Kesungguhan" },
      { no:4, latin:"Bulghah",          arab:"بُلْغَة",          arti:"Bekal" },
      { no:5, latin:"Shuhbat ustadz",   arab:"صُحْبَةُ أُسْتَاذ", arti:"Bimbingan guru" },
      { no:6, latin:"Thulu zaman",      arab:"طُوْلُ زَمَان",     arti:"Waktu yang lama" }
    ]
  }
};
