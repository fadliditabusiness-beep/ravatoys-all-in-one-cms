import { siteConfig } from "./data";

export type LegalSection = {
  id: string;
  title: string;
  // A string is a paragraph, an array is a bullet list.
  body: Array<string | string[]>;
};

export type LegalDocument = {
  title: string;
  description: string;
  sections: LegalSection[];
};

// Bump whenever the text below changes in substance.
export const LEGAL_UPDATED_AT = "2026-12-29";

export const legalLinks = [
  { label: "Ketentuan Layanan", href: "/terms" },
  { label: "Kebijakan Privasi", href: "/privacy" },
  { label: "Hapus Data", href: "/data-deletion" },
];

const { name } = siteConfig;

export const termsOfService: LegalDocument = {
  title: "Ketentuan Layanan",
  description: `Ketentuan penggunaan situs dan pemesanan produk ${name}.`,
  sections: [
    {
      id: "penerimaan",
      title: "Penerimaan ketentuan",
      body: [
        `Ketentuan ini berlaku saat kamu menggunakan situs ${name} atau memesan produk melalui situs ini. Dengan melanjutkan, kamu menyetujui ketentuan ini. Jika tidak setuju, mohon tidak menggunakan layanan kami.`,
        "Pemesanan dilakukan oleh orang dewasa. Anak di bawah 18 tahun perlu didampingi orang tua atau wali.",
      ],
    },
    {
      id: "pemesanan",
      title: "Pemesanan",
      body: [
        "Situs ini menampilkan katalog dan membantu menyusun pesanan. Setelah kamu mengisi formulir checkout, rincian pesanan dibuka di WhatsApp untuk kamu kirim kepada kami.",
        "Pesanan baru berlaku setelah kami mengonfirmasi ketersediaan barang, total biaya, dan cara pembayaran lewat WhatsApp. Mohon pastikan nama, nomor HP, dan alamat yang kamu berikan sudah benar.",
      ],
    },
    {
      id: "harga",
      title: "Harga dan pembayaran",
      body: [
        "Harga ditampilkan dalam Rupiah dan dapat berubah sewaktu-waktu. Harga yang berlaku adalah harga yang kami konfirmasi untuk pesananmu.",
        "Total di halaman checkout belum memperhitungkan ongkos kirim. Jika ada, ongkos kirim disampaikan saat konfirmasi. Situs ini tidak memproses pembayaran dan tidak meminta data kartu, PIN, atau kode OTP.",
      ],
    },
    {
      id: "pengiriman",
      title: "Pengiriman",
      body: [
        "Kami mengirim ke seluruh Indonesia. Pesanan biasanya diproses 1-2 hari kerja setelah dikonfirmasi. Lama perjalanan bergantung pada jasa pengiriman dan lokasi tujuan.",
      ],
    },
    {
      id: "barang-rusak",
      title: "Barang rusak atau cacat produksi",
      body: [
        "Hubungi kami lewat WhatsApp maksimal 2x24 jam setelah barang diterima, disertai foto atau video produk. Kami akan membantu proses penggantian.",
        "Ketentuan ini tidak mengurangi hak kamu sebagai konsumen menurut peraturan yang berlaku.",
      ],
    },
    {
      id: "marketplace",
      title: "Pembelian lewat marketplace",
      body: [
        "Halaman produk dapat memuat tautan ke Shopee, Tokopedia, dan TikTok Shop. Pembelian di sana mengikuti harga, pembayaran, pengembalian, dan kebijakan privasi marketplace tersebut.",
      ],
    },
    {
      id: "keamanan-produk",
      title: "Penggunaan produk",
      body: [
        "Ikuti rentang usia dan petunjuk pada setiap produk, dan dampingi anak saat bermain, terutama jika produk memiliki bagian kecil.",
        "Warna dan ukuran barang bisa sedikit berbeda dari foto karena pencahayaan dan layar perangkat.",
      ],
    },
    {
      id: "hak-cipta",
      title: "Hak kekayaan intelektual",
      body: [
        `Logo, foto, desain, teks, dan materi di situs ini adalah milik ${name} atau pemberi lisensinya. Materi tersebut tidak boleh disalin, dijual, atau disebarkan untuk tujuan komersial tanpa izin tertulis.`,
      ],
    },
    {
      id: "perubahan",
      title: "Perubahan dan hukum yang berlaku",
      body: [
        "Kami dapat memperbarui ketentuan ini. Versi terbaru selalu ada di halaman ini beserta tanggal pembaruannya. Pesanan yang sudah dikonfirmasi mengikuti ketentuan saat konfirmasi.",
        "Ketentuan ini tunduk pada hukum Republik Indonesia. Jika ada perselisihan, kami mengutamakan penyelesaian secara musyawarah.",
      ],
    },
  ],
};

// Describes what the code actually does. Update it when adding analytics,
// accounts, online payment or anything else that touches personal data.
export const privacyPolicy: LegalDocument = {
  title: "Kebijakan Privasi",
  description: `Data apa yang digunakan ${name}, untuk apa, dan pilihan yang kamu miliki.`,
  sections: [
    {
      id: "ringkasan",
      title: "Ringkasan",
      body: [
        "Situs ini tidak memiliki akun pelanggan. Isi formulir checkout dan kontak tidak disimpan di server situs, tetapi dimasukkan ke pesan WhatsApp yang kamu kirim sendiri. Kami tidak menjual data pribadi.",
      ],
    },
    {
      id: "data-yang-digunakan",
      title: "Data yang digunakan",
      body: [
        [
          "Data pesanan: nama, nomor HP, alamat pengiriman, isi pesanan, dan catatan yang kamu tulis.",
          "Pesan kontak: nama dan isi pesan.",
          "Percakapan WhatsApp: nomor, nama profil, pesan, serta foto atau video yang kamu kirim, misalnya untuk klaim barang rusak.",
          "Keranjang belanja: nama, gambar, harga, dan jumlah produk. Data ini tersimpan di browser kamu.",
          "Data teknis: alamat IP dan informasi browser dapat tercatat oleh penyedia hosting saat situs diakses.",
        ],
      ],
    },
    {
      id: "tujuan",
      title: "Tujuan penggunaan",
      body: [
        [
          "Mengonfirmasi, memproses, dan mengirim pesanan.",
          "Menjawab pertanyaan dan menangani klaim barang.",
          "Menjaga keamanan dan kelancaran situs.",
          "Memenuhi kewajiban hukum, misalnya pencatatan transaksi.",
        ],
        "Kami memproses data untuk memenuhi pesanan yang kamu minta, berdasarkan persetujuanmu, atau karena diwajibkan oleh hukum.",
      ],
    },
    {
      id: "penyimpanan-browser",
      title: "Penyimpanan di browser",
      body: [
        "Keranjang disimpan di localStorage browser dengan nama rava-cart agar tidak hilang saat halaman ditutup. Data itu tetap ada sampai kamu mengosongkan keranjang, menghapus data situs, atau memakai tombol di halaman Hapus Data.",
        "Situs ini tidak memasang cookie iklan atau alat analitik.",
      ],
    },
    {
      id: "pihak-lain",
      title: "Pihak lain yang terlibat",
      body: [
        [
          "WhatsApp, untuk menerima pesanan dan pesan.",
          "Jasa pengiriman, yang menerima nama, nomor HP, dan alamat tujuan.",
          "Penyedia hosting, untuk menjalankan situs.",
          "Google Fonts, untuk memuat ikon. Alamat IP kamu terkirim ke Google saat ikon dimuat.",
          "Marketplace dan media sosial, jika kamu membuka tautannya.",
        ],
        "Sebagian pihak tersebut dapat memproses data di luar Indonesia dan memiliki kebijakan privasi sendiri. Kami juga dapat memberikan data jika diwajibkan oleh hukum.",
      ],
    },
    {
      id: "lama-penyimpanan",
      title: "Lama penyimpanan",
      body: [
        "Data pesanan dan percakapan kami simpan selama diperlukan untuk menyelesaikan pesanan, menangani klaim, dan memenuhi kewajiban hukum. Setelah itu data dihapus atau dibuat tidak dapat dikenali.",
      ],
    },
    {
      id: "hak-kamu",
      title: "Hak kamu",
      body: [
        "Sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, kamu dapat meminta akses, salinan, perbaikan, atau penghapusan data, serta menarik persetujuan. Hubungi kami lewat WhatsApp, atau gunakan halaman Hapus Data untuk permintaan penghapusan.",
        "Kami dapat meminta konfirmasi dari nomor yang dipakai saat memesan agar data tidak diberikan kepada orang lain.",
      ],
    },
    {
      id: "data-anak",
      title: "Data anak",
      body: [
        "Produk kami untuk anak, tetapi situs ini ditujukan bagi orang tua, wali, dan pendidik. Kami tidak dengan sengaja mengumpulkan data langsung dari anak. Jika anakmu mengirim data kepada kami, hubungi kami agar dapat dihapus.",
      ],
    },
    {
      id: "perubahan",
      title: "Perubahan kebijakan",
      body: [
        "Kebijakan ini dapat diperbarui jika cara kami memproses data berubah. Versi terbaru dan tanggal pembaruannya selalu ada di halaman ini.",
      ],
    },
  ],
};

export const dataDeletion: LegalDocument = {
  title: "Hapus Data",
  description: `Hapus data ${name} di browser ini atau ajukan penghapusan data pesanan dan percakapan.`,
  sections: [
    {
      id: "yang-dihapus",
      title: "Yang dapat dihapus",
      body: [
        [
          "Nama, nomor HP, dan alamat dari pesanan sebelumnya.",
          "Percakapan WhatsApp beserta foto atau video yang kami simpan.",
        ],
      ],
    },
    {
      id: "proses",
      title: "Proses setelah permintaan dikirim",
      body: [
        "Kirim permintaan dari nomor WhatsApp yang dipakai saat memesan. Kami mencocokkan nomor tersebut, menghapus datanya, lalu mengabari kamu lewat percakapan yang sama. Permintaan ini tidak dikenakan biaya.",
      ],
    },
    {
      id: "pengecualian",
      title: "Yang mungkin tetap disimpan",
      body: [
        "Catatan transaksi yang wajib disimpan menurut hukum, dan data pesanan yang masih berjalan atau dalam proses klaim, belum dapat dihapus. Kami akan memberi tahu jika ini berlaku untuk datamu.",
        "Penghapusan oleh kami tidak menghapus pesan di perangkatmu atau data yang dipegang WhatsApp, marketplace, dan jasa pengiriman. Ajukan permintaan langsung kepada layanan tersebut.",
      ],
    },
  ],
};
