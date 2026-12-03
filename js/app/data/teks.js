/* ═══════════════════════════════════════════════════════════════════
   DUL LAYOS — TEKS.JS
   Default text untuk semua section yang di-inject ke landing page.
   Data dari dashboard admin (localStorage) akan override ini.
   ═══════════════════════════════════════════════════════════════════ */

window.TEKS = {

  /* ═══════════════════════════════════════════════════════
     1. ANNOUNCEMENT BAR
     ═══════════════════════════════════════════════════════ */
  announcement: {
    text: '🎉 <strong>PROMO SPESIAL</strong> — Diskon 15% untuk sewa paket lengkap Tahun ini! Chat WA sekarang.'
  },

  /* ═══════════════════════════════════════════════════════
     2. HERO
     ═══════════════════════════════════════════════════════ */
  hero: {
    badge: 'Melayani 24 Jam · Area Tegal & Sekitarnya',
    title: 'Sewa <span class="accent">Tenda, Layos & Equipment</span> Hajatan Terlengkap',
    subtitle: 'Solusi perlengkapan hajatan, pesta pernikahan, khitanan, dan event besar. Peralatan bersih, rapi, terawat, dan siap melayani dengan profesional.',
    btnPrimary: 'Lihat Peralatan',
    btnSecondary: 'Tanya Admin',
    stats: [
      { value: 13, suffix: '+', label: 'Tahun Pengalaman' },
      { value: 300, suffix: '',  label: 'Acara Sukses' },
      { value: 98, suffix: '%', label: 'Kepuasan Klien' }
    ]
  },

  /* ═══════════════════════════════════════════════════════
     3. TRUST BAR
     ═══════════════════════════════════════════════════════ */
  trust: {
    label: 'Dipercaya oleh 300+ keluarga di Tegal',
    items: [
      { icon: 'fa-award',                text: '<span class="trust-count">300+</span> Acara Sukses' },
      { icon: 'fa-star',                 text: 'Rating <span class="trust-rating">4.9</span>/5' },
      { icon: 'fa-clock',                text: 'Melayani 24 Jam' },
      { icon: 'fa-truck-fast',           text: 'Gratis Pemasangan' },
      { icon: 'fa-shield-halved',        text: 'Garansi Kualitas' },
      { icon: 'fa-hand-holding-dollar',  text: 'Harga Terjangkau' }
    ]
  },

  /* ═══════════════════════════════════════════════════════
     4. BLOG / ARTIKEL (header only — isi dari dashboard)
     ═══════════════════════════════════════════════════════ */
  blog: {
    tag: '<i class="fa-solid fa-newspaper"></i> ARTIKEL',
    title: 'Tips & Inspirasi Hajatan',
    subtitle: 'Panduan praktis dan inspirasi untuk membuat acara Anda lebih berkesan.'
  },

  /* ═══════════════════════════════════════════════════════
     5. KEUNGGULAN / FEATURES
     ═══════════════════════════════════════════════════════ */
  features: {
    tag: '<i class="fa-solid fa-award"></i> KEUNGGULAN',
    title: 'Kenapa Pilih Dul Layos?',
    subtitle: 'Kami tidak hanya menyewakan peralatan — kami memberikan pengalaman hajatan yang tenang dan profesional.',
    items: [
      {
        icon: 'fa-truck-fast',
        title: 'Gratis Pemasangan',
        desc: 'Tim kami datang, memasang, dan merapikan semua peralatan tanpa biaya tambahan di area Tegal.'
      },
      {
        icon: 'fa-broom',
        title: 'Peralatan Bersih',
        desc: 'Setiap tenda, kursi, dan meja dibersihkan dan diperiksa sebelum dikirim ke lokasi acara.'
      },
      {
        icon: 'fa-clock',
        title: 'Respon Cepat 24 Jam',
        desc: 'Butuh mendadak? Tim kami siap dihubungi kapan saja, termasuk malam hari dan hari libur.'
      },
      {
        icon: 'fa-hand-holding-dollar',
        title: 'Harga Terjangkau',
        desc: 'Paket sewa fleksibel sesuai budget. Bisa nego, bisa custom sesuai kebutuhan acara Anda.'
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════
     6. KATALOG / GALERI (header only — isi dari dashboard)
     ═══════════════════════════════════════════════════════ */
  gallery: {
    tag: '<i class="fa-solid fa-images"></i> GALERI',
    title: 'Album Dokumentasi',
    subtitle: 'Klik gambar untuk memperbesar. Klik hati untuk simpan ke favorit.'
  },

  /* ═══════════════════════════════════════════════════════
     7. EQUIPMENT / PERALATAN (header only — isi dari dashboard)
     ═══════════════════════════════════════════════════════ */
  equipment: {
    tag: '<i class="fa-solid fa-boxes-packing"></i> PERALATAN',
    title: 'Sewa Peralatan Hajatan',
    subtitle: 'Pilih unit sesuai kebutuhan. Harga bisa nego untuk paket besar.'
  },

  /* ═══════════════════════════════════════════════════════
     8. PAKET BUNDLING / PRICING
     ═══════════════════════════════════════════════════════ */
  pricing: {
    tag: '<i class="fa-solid fa-crown"></i> PAKET BUNDLING',
    title: 'Paket Hemat untuk Acara Anda',
    subtitle: 'Pilih paket sesuai ukuran acara. Bisa custom sesuai kebutuhan.',
    items: [
      {
        name: 'Paket Kecil',
        desc: 'Cocok untuk acara keluarga kecil, pengajian, atau syukuran.',
        amount: 'Rp 700rb - 1,5jt',
        period: '/ acara',
        badge: '',
        featured: false,
        features: [
          { text: 'Tenda 4×6 meter',        yes: true },
          { text: '90 kursi 50 meja + brongsong',       yes: true },
          { text: 'Sound system',     yes: true },
          { text: 'Gratis pemasangan',      yes: true },
          { text: 'MC & operator',          yes: true },
          { text: 'Dekorasi premium',       yes: false }
        ],
        btnText: 'Pilih Paket'
      },
      {
        name: 'Paket Menengah',
        desc: 'Cocok untuk pernikahan, khitanan, atau ulang tahun besar.',
        amount: 'Rp 2,5-5jt',
        period: '/ acara',
        badge: '⭐ PALING LARIS',
        featured: true,
        features: [
          { text: 'Tenda 8×12 meter',       yes: true },
          { text: '180 kursi 100 meja + Brongsong',      yes: true },
          { text: 'Sound system 3000W',     yes: true },
          { text: 'Gratis pemasangan',      yes: true },
          { text: 'MC & operator',          yes: true },
          { text: 'Dekorasi Premium',     yes: true }
        ],
        btnText: 'Pilih Paket'
      },
      {
        name: 'Paket Besar',
        desc: 'Cocok untuk pernikahan besar, event perusahaan, atau hajatan besar.',
        amount: 'Rp 5-15jt',
        period: '/ acara',
        badge: '',
        featured: false,
        features: [
          { text: 'Tenda 12×18 meter',      yes: true },
          { text: '250 kursi 150 meja + brongsong',      yes: true },
          { text: 'Sound system 5000W',     yes: true },
          { text: 'Gratis pemasangan',      yes: true },
          { text: 'MC & 2 operator',        yes: true },
          { text: 'Dekorasi vvip premium',       yes: true }
        ],
        btnText: 'Pilih Paket'
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════
     9. TESTIMONI (header only — isi dari dashboard)
     ═══════════════════════════════════════════════════════ */
  testimoni: {
    tag: '<i class="fa-solid fa-star"></i> TESTIMONI',
    title: 'Kata Pelanggan Kami',
    subtitle: 'Ratusan keluarga sudah mempercayakan hajatannya kepada Dul Layos.'
  },

  /* ═══════════════════════════════════════════════════════
     10. TEAM (header only — isi dari dashboard)
     ═══════════════════════════════════════════════════════ */
  team: {
    tag: '<i class="fa-solid fa-people-group"></i> TIM KAMI',
    title: 'Orang-Orang di Balik Layar',
    subtitle: 'Tim yang siap melayani hajatan Anda dengan sepenuh hati.'
  },

  /* ═══════════════════════════════════════════════════════
     11. TIMELINE / SEJARAH
     ═══════════════════════════════════════════════════════ */
  timeline: {
    tag: '<i class="fa-solid fa-timeline"></i> PERJALANAN',
    title: 'Sejarah Dul Layos',
    subtitle: 'Perjalanan kami dari usaha kecil hingga menjadi pilihan hajatan di Tegal.',
    items: [
      {
        year: '2013',
        title: 'Awal Berdiri',
        desc: 'Mas Dul memulai usaha dengan 1 tenda dan dekorasi, melayani hajatan Desa.'
      },
      {
        year: '2018',
        title: 'Ekspansi Peralatan',
        desc: 'Menambah sound system, lampu,panggung,   jenset, prasmanan, dan memperluas layanan ke seluruh Tegal.'
      },
      {
        year: '2021',
        title: '300 Acara Terlampaui',
        desc: 'Telah melayani lebih dari 300 acara hajatan dengan tingkat kepuasan 96%.'
      },
      {
        year: '2026',
        title: 'Era Digital',
        desc: 'Meluncurkan website resmi untuk mempermudah pemesanan dan pelayanan secara online.'
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════
     12. FAQ
     ═══════════════════════════════════════════════════════ */
  faq: {
    tag: '<i class="fa-solid fa-circle-question"></i> FAQ',
    title: 'Pertanyaan yang Sering Ditanya',
    subtitle: 'Belum nemu jawabannya? Langsung chat WhatsApp kami.',
    items: [
      {
        q: 'Berapa minimal order sewa?',
        a: 'Tidak ada minimal order. Mau sewa 1 unit atau 100 unit, kami layani. Tapi untuk area di luar Tegal, ada biaya transportasi tambahan.'
      },
      {
        q: 'Apakah gratis pemasangan?',
        a: 'Ya, gratis pemasangan untuk area Tegal kota dan sekitarnya. Untuk luar kota, ada biaya transport sesuai jarak.'
      },
      {
        q: 'Berapa lama durasi sewa?',
        a: 'Standar 1 hari (24 jam). Untuk acara multi-hari, ada paket khusus dengan harga lebih hemat. Tanyakan langsung ke admin.'
      },
      {
        q: 'Bagaimana cara pembayaran?',
        a: 'DP 30% saat booking, sisanya dibayar saat acara selesai. Bisa transfer bank, e-wallet, atau cash.'
      },
      {
        q: 'Apakah bisa batal atau reschedule?',
        a: 'Bisa. Reschedule gratis minimal H-3 sebelum acara. Pembatalan H-1 atau hari-H dikenakan biaya 30% dari DP.'
      },
      {
        q: 'Apakah menerima pesanan mendadak?',
        a: 'Bisa, tergantung ketersediaan stok. Kalau stok ada, kami bisa proses pemasangan di hari yang sama. Chat admin untuk cek ketersediaan.'
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════
     13. CTA
     ═══════════════════════════════════════════════════════ */
  cta: {
    title: 'Siap Bikin Acara Anda Berkesan?',
    subtitle: 'Chat kami sekarang dan dapatkan konsultasi gratis untuk kebutuhan hajatan Anda. Respon cepat 24 jam.',
    btnWa: 'Chat WhatsApp',
    btnTelp: 'Telepon Langsung'
  },

  /* ═══════════════════════════════════════════════════════
     14. NEWSLETTER
     ═══════════════════════════════════════════════════════ */
  newsletter: {
    title: 'Dapatkan Info Promo & Tips',
    subtitle: 'Subscribe untuk menerima penawaran spesial dan tips hajatan langsung ke WhatsApp atau email Anda.',
    btn: 'Subscribe',
    placeholder: 'Nomor WhatsApp atau email'
  },

  /* ═══════════════════════════════════════════════════════
     15. LOKASI + KONTAK
     ═══════════════════════════════════════════════════════ */
  lokasi: {
    tag: '<i class="fa-solid fa-location-dot"></i> LOKASI & KONTAK',
    title: 'Kunjungi Kami',
    subtitle: 'Silakan datang langsung atau hubungi kami untuk info lebih lanjut.',
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.320491848529!2d109.1383888!3d-6.9714375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTgnMTcuMiJTIDEwOcKwMDgnMTguMiJF!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid',
    contactItems: [
      {
        icon: 'fa-brands fa-whatsapp',
        label: 'WhatsApp',
        value: '<a href="https://wa.me/628157772360">0815-7772-360</a>'
      },
      {
        icon: 'fa-solid fa-location-dot',
        label: 'Alamat',
        value: 'Tegal, Jawa Tengah'
      },
      {
        icon: 'fa-solid fa-clock',
        label: 'Jam Operasional',
        value: '24 Jam Nonstop'
      },
      {
        icon: 'fa-brands fa-instagram',
        label: 'Instagram',
        value: '<a href="https://instagram.com/abdul_kodir_layos" target="_blank">@abdul_kodir_layos</a>'
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════
     16. FOOTER
     ═══════════════════════════════════════════════════════ */
  footer: {
    brand: 'Dul Layos Tegal',
    brandDesc: 'Persewaan tenda, layos, sound system, kursi meja, dan peralatan hajatan terlengkap di Tegal. Melayani dengan sepenuh hati sejak 2013.',
    socials: [
      { icon: 'fa-brands fa-whatsapp',  url: 'https://wa.me/628157772360',                  title: 'WhatsApp' },
      { icon: 'fa-brands fa-instagram', url: 'https://instagram.com/abdul_kodir_layos',      title: 'Instagram' },
      { icon: 'fa-brands fa-facebook',  url: '#',                                             title: 'Facebook' },
      { icon: 'fa-brands fa-telegram',  url: '#',                                             title: 'Telegram' }
    ],
    colLayanan: {
      title: 'Layanan',
      items: [
        { text: 'Sewa Tenda',      url: '#sewa' },
        { text: 'Sewa Layos',      url: '#sewa' },
        { text: 'Sound System',    url: '#sewa' },
        { text: 'Kursi & Meja',    url: '#sewa' }
      ]
    },
    colNavigasi: {
      title: 'Navigasi',
      items: [
        { text: 'Beranda',         url: '#home' },
        { text: 'Artikel',         url: '#blog' },
        { text: 'Paket Bundling',  url: '#paket' },
        { text: 'FAQ',             url: '#faq' }
      ]
    },
    colKontak: {
      title: 'Kontak',
      items: [
        { icon: 'fa-brands fa-whatsapp',   text: '0815-7772-360',        url: 'https://wa.me/628157772360' },
        { icon: 'fa-solid fa-location-dot', text: 'Tegal, Jawa Tengah',  url: '#lokasi' },
        { icon: 'fa-solid fa-clock',        text: '24 Jam Nonstop',      url: '#' }
      ]
    },
    copyright: '&copy; 2013-2026 <strong>Dul Layos Tegal</strong>. All Rights Reserved.',
    bottomLinks: [
      { text: 'Kebijakan Privasi',    url: '#' },
      { text: 'Syarat & Ketentuan',   url: '#' },
      { text: 'Sitemap',              url: '#' }
    ],
    madeWith: 'Powerred By <i class="fa-solid fa-heart" style="color: var(--danger);"></i> Destweb'
  }

};