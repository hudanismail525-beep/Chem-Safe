import { GhsCategory, GhsCode } from '../types/chemical';

export const REFERENCE_MSDS_PDF_URL = '/assets/aistudio/KONSEP_PITIOGRAM_HKI_revisi_c2e203f7.pdf';

export const GHS_CATEGORIES: GhsCategory[] = [
  {
    code: 'GHS01',
    name: 'Explosive',
    englishName: 'Mudah Meledak & Risiko Ledakan Khusus',
    shortDescription:
      'Bahan atau campuran tidak stabil yang berisiko meledak akibat gesekan, benturan, panas, pengeringan, atau penyimpanan terlalu lama.',
    pdfCountNote: '2 bahan utama + 2 catatan risiko ledakan sekunder',
    accentHex: '#DC2626',
    badgeBgClass: 'bg-red-50',
    badgeTextClass: 'text-red-800',
    badgeBorderClass: 'border-red-200',
    primaryRisk: 'Ledakan mendadak tanpa api eksternal (gesekan tutup botol, kristal kering, atau dekomposisi senyawa azida/nitrida).',
    focusEmergency: 'Evakuasi total; jangan sentuh/putar tutup botol kering',
    mandatoryPrevention: [
      'Pastikan Asam Pikrat selalu terendam air minimal 30% dan tidak pernah dibiarkan mengering/mengkristal.',
      'Larutan Reagen Tollens hanya dibuat secukupnya saat praktikum dan langsung dinetralkan dengan asam encer setelah dipakai.',
      'Hindari mencampur Kalium Klorat dengan belerang (sulfur) atau bahan organik; awasi kerak kuning pada Logam Kalium.',
    ],
    emergencySteps: {
      skinEye:
        'Untuk Asam Pikrat atau Reagen Tollens: segera bilas air mengalir deras minimal 15–20 menit, lepas pakaian terkontaminasi, WAJIB segera ke IGD (Asam Pikrat juga beracun akut via kulit).',
      inhalationIngestion:
        'Segera evakuasi ke udara segar. Jika tertelan atau terhirup uap/debu, JANGAN dipaksa muntah dan segera bawa ke IGD bersama informasi bahan.',
      fireExplosionSpill:
        'TIDAK ADA pemadaman jarak dekat. JANGAN menyentuh, mengguncang, atau memutar tutup botol Asam Pikrat kering / Reagen Tollens tua / Kalium berkerak kuning. Segera EVAKUASI ruangan, isolasi radius aman, dan hubungi K3 / Damkar.',
    },
    firstAidGeneral:
      'Prioritaskan evakuasi jiwa dari area ledakan. Jika terjadi paparan bahan basah ke kulit/mata, bilas air mengalir 15–20 menit dan segera rujuk ke IGD.',
    secondaryExplosionNote:
      'Catatan Risiko Ledakan Sekunder (Dokumen Lab SMAN 1 Malang): Kalium Klorat + sulfur/organik; Logam Kalium berkerak kuning.',
    verificationNote:
      'Bersumber dari Dokumen Klasifikasi GHS Lab Kimia SMAN 1 Malang. Perlu pemeriksaan rutin kondisi kebasahan Asam Pikrat dan masa simpan reagen oleh laboran.',
  },
  {
    code: 'GHS02',
    name: 'Flammable',
    englishName: 'Mudah Terbakar & Padatan Reaktif Air',
    shortDescription:
      'Cairan pelarut organik mudah menyala, padatan mudah terbakar, serta logam/karbida yang bereaksi hebat dengan air menghasilkan gas mudah terbakar.',
    accentHex: '#EA580C',
    badgeBgClass: 'bg-orange-50',
    badgeTextClass: 'text-orange-800',
    badgeBorderClass: 'border-orange-200',
    primaryRisk: 'Kebakaran cepat (Kelas B untuk cairan), api nyaris tak terlihat (Methanol), serta ledakan gas H₂ atau asetilena bila logam/karbida terkena air (Kelas D).',
    focusEmergency: 'Cairan: APAR CO₂/Dry Chem | Logam/CaC₂: Pasir Kering/Kelas D (NO AIR!)',
    mandatoryPrevention: [
      'Jauhkan seluruh pelarut organik dan padatan mudah terbakar dari nyala api pembakar bunsen, percikan listrik, dan oksidator.',
      'Simpan Logam Na, K, Ca dalam minyak inert/tertutup rapat bebas lembap; simpan CaC₂ dalam wadah kedap air.',
      'Kerjakan pelarut volatil seperti Benzene dan Methanol di lemari asam dengan ventilasi baik.',
    ],
    emergencySteps: {
      skinEye:
        'Pelarut organik: bilas air mengalir 15 menit (Methanol & Benzene wajib ke IGD). Logam Na/K/Ca & CaC₂: JANGAN langsung disiram sedikit air! Singkirkan serpihan secara kering (pinset/tisu kering) dulu, BARU bilas air sangat banyak min. 15 menit & segera ke IGD.',
      inhalationIngestion:
        'Pindahkan korban ke udara segar bila menghirup uap pelarut. Untuk Methanol atau Benzene, wajib evaluasi medis segera di IGD.',
      fireExplosionSpill:
        'Jika Terbakar — Cairan (Kelas B): Gunakan APAR CO₂, Dry Chemical (ABC), atau Busa tahan alkohol (AFFF-AR). DILARANG menyemprot air bertekanan deras. Waspada api Methanol yang nyaris tak terlihat. Jika Terbakar — Logam & Karbida (Kelas D): DILARANG KERAS MENYIRAM AIR ATAU CO₂ (khusus Na, K, Ca, Mg, Al) karena memicu ledakan gas H₂ / asetilena! Gunakan APAR Kelas D, PASIR KERING, atau soda ash (Na₂CO₃ kering). Khusus CaC₂ boleh pakai Dry Chemical/CO₂.',
    },
    firstAidGeneral:
      'Hentikan sumber api dengan media pemadam sesuai kelas (Kelas B vs Kelas D). Bilas paparan kulit pelarut dengan air 15 menit; untuk logam reaktif, bersihkan kering terlebih dahulu sebelum bilas air deras.',
    verificationNote:
      'Bersumber dari Dokumen Klasifikasi GHS Lab Kimia SMAN 1 Malang. Pastikan ketersediaan pasir kering dan APAR CO₂/Dry Chemical di area praktikum.',
  },
  {
    code: 'GHS03',
    name: 'Oxidizing',
    englishName: 'Pengoksidasi',
    shortDescription:
      'Bahan kimia kaya oksigen yang dapat memicu atau memperhebat kebakaran bahan lain walaupun tanpa oksigen dari udara.',
    accentHex: '#D97706',
    badgeBgClass: 'bg-amber-50',
    badgeTextClass: 'text-amber-800',
    badgeBorderClass: 'border-amber-200',
    primaryRisk: 'Mempercepat pembakaran hebat atau penyalaan spontan bila tercampur bahan organik, tisu, kertas, serbuk kayu, atau reduktor.',
    focusEmergency: 'Pisah dari bahan mudah terbakar; api: banjiri air dari jauh',
    mandatoryPrevention: [
      'Simpan terpisah dari bahan mudah terbakar (GHS02), pelarut organik, sulfur, dan serbuk logam.',
      'DILARANG menyerap tumpahan oksidator menggunakan tisu, kertas saring, atau serbuk gergaji karena berisiko terbakar spontan.',
      'Gunakan sarung tangan tahan bahan kimia dan kacamata pelindung saat menimbang oksidator kuat.',
    ],
    emergencySteps: {
      skinEye:
        'Segera bilas air mengalir deras min. 15 menit. Untuk HNO₃, H₂O₂ 30%, KMnO₄, AgNO₃, K₂Cr₂O₇, Kalsium Hipoklorit, dan senyawa Raksa: WAJIB segera ke IGD jika kena mata atau kulit luas.',
      inhalationIngestion:
        'Evakuasi ke udara segar bila terhirup uap/debu oksidator (misalnya uap asam nitrat atau debu klorat). Jika tertelan, bilas mulut, jangan paksa muntah, bawa segera ke IGD.',
      fireExplosionSpill:
        'Gunakan AIR dalam jumlah sangat banyak (banjiri/pendinginan) dari jarak aman — APAR CO₂/Dry Chemical kurang efektif karena oksidator menyuplai oksigen sendiri. DILARANG menyerap tumpahan oksidator dengan tisu/kertas/serbuk gergaji (terbakar spontan). Evakuasi bila oksidator tercampur bahan organik & berasap hebat.',
    },
    firstAidGeneral:
      'Bilas area terkontaminasi dengan air mengalir minimal 15 menit dan segera rujuk ke IGD untuk paparan mata atau oksidator kuat/beracun.',
    verificationNote:
      'Bersumber dari Dokumen Klasifikasi GHS Lab Kimia SMAN 1 Malang. Beberapa entri (mis. Asam Klorit dan Raksa Nitrit/Nitrat) ditandai perlu verifikasi identitas label fisik botol.',
  },
  {
    code: 'GHS05',
    name: 'Corrosive',
    englishName: 'Korosif & Kerusakan Mata Serius',
    shortDescription:
      'Asam kuat, basa kuat, dan garam/reagen tertentu yang dapat merusak jaringan kulit, menyebabkan kebutaan permanen pada mata, serta merusak logam.',
    accentHex: '#BE123C',
    badgeBgClass: 'bg-rose-50',
    badgeTextClass: 'text-rose-800',
    badgeBorderClass: 'border-rose-200',
    primaryRisk: 'Luka bakar kimia berat pada kulit dan kerusakan mata permanen akibat reaksi asam/basa kuat atau panas hidrasi.',
    focusEmergency: 'Bilas air deras 15–20 menit; jangan netralkan di kulit',
    mandatoryPrevention: [
      'Saat mengencerkan asam pekat (terutama H₂SO₄), selalu tuang asam ke dalam air secara perlahan, JANGAN air ke dalam asam.',
      'Wajib menggunakan jas lab, sarung tangan nitril/tahan kimia, dan kacamata pelindung (goggles).',
      'Kerjakan bahan korosif berasap (HCl pekat, HNO₃, NH₃ 25%, Air Bromin) di dalam lemari asam.',
    ],
    emergencySteps: {
      skinEye:
        'Kontak Kulit: Segera bilas air mengalir deras min. 15–20 menit sambil melepas pakaian/jam terkontaminasi. JANGAN menetralkan asam/basa di kulit dengan bahan kimia lain. Khusus FENOL: usap dengan PEG 400 (bila ada) lalu bilas air deras 15–20 menit & segera ke IGD (efek mati rasa menipu keparahan luka). Khusus CaO/Logam Na/K: sapu kering dulu baru bilas air banyak. Kontak Mata: Segera bilas di eyewash / air mengalir deras min. 15–20 menit dengan kelopak mata ditahan terbuka dan bola mata digerakkan. WAJIB segera ke IGD.',
      inhalationIngestion:
        'Terhirup uap korosif (HCl, HNO₃, NH₃, Br₂): evakuasi ke udara segar, segera ke IGD. Tertelan: bilas mulut, JANGAN dipaksa muntah, segera ke IGD.',
      fireExplosionSpill:
        'Sebagian besar tidak mudah terbakar (kecuali Asam Asetat Glasial, Fenol, Logam Na/K). JANGAN semprot air langsung ke H₂SO₄ pekat atau AlCl₃ anhidrat (reaksi panas hebat & uap asam) — pakai CO₂ / Dry Chemical.',
    },
    firstAidGeneral:
      'Bilas air mengalir deras 15–20 menit tanpa penundaan. Jangan pernah menetralkan asam dengan basa (atau sebaliknya) di kulit atau mata karena menimbulkan panas reaksi.',
    verificationNote:
      'Bersumber dari Dokumen Klasifikasi GHS Lab Kimia SMAN 1 Malang. Periksa ketersediaan eyewash dan pancuran keselamatan (safety shower) sebelum praktikum.',
  },
  {
    code: 'GHS06',
    name: 'Acute Toxicity',
    englishName: 'Beracun Akut (Tengkorak & Tulang Bersilang)',
    shortDescription:
      'Bahan yang berpotensi menyebabkan keracunan serius hingga fatal dalam waktu singkat jika tertelan, terhirup, atau terserap melalui kulit.',
    accentHex: '#991B1B',
    badgeBgClass: 'bg-red-50',
    badgeTextClass: 'text-red-900',
    badgeBorderClass: 'border-red-300',
    primaryRisk: 'Keracunan akut sistemik bahkan melalui serapan kulit (Methanol, Fenol, Raksa, Arsenik, Asam Pikrat, Air Bromin) atau inhalasi uap beracun.',
    focusEmergency: 'Wajib lemari asam & lemari terkunci; paparan = segera ke IGD',
    mandatoryPrevention: [
      'Bahan beracun akut wajib disimpan di lemari terkunci dengan pengawasan guru/laboran dan digunakan di lemari asam.',
      'Dilarang keras memipet dengan mulut, makan, atau minum di dalam laboratorium.',
      'Gunakan sarung tangan tahan bahan kimia ganda bila menangani senyawa Raksa, Arsenik, Fenol, atau Methanol.',
    ],
    emergencySteps: {
      skinEye:
        'Segera bilas air mengalir deras & sabun min. 15–20 menit, lepas pakaian terkontaminasi. WAJIB segera ke IGD (Methanol, Fenol, Raksa, Arsenik, Asam Pikrat, & Air Bromin dapat meracuni tubuh lewat serapan kulit).',
      inhalationIngestion:
        'DARURAT MEDIS! Jika terhirup, segera bawa ke udara segar & panggil bantuan medis. Jika tertelan, JANGAN dipaksa muntah kecuali atas instruksi dokter — segera bawa ke IGD bersama label/SDS bahan.',
      fireExplosionSpill:
        'Pakai respirator / jauhi asap (pembakaran senyawa Raksa & Arsenik melepas uap logam sangat mematikan). Untuk Methanol/Formaldehida/Fenol gunakan APAR CO₂ / Dry Chemical / busa.',
    },
    firstAidGeneral:
      'Setiap paparan bahan GHS06 merupakan darurat medis: segera bersihkan kontaminasi, evakuasi ke udara segar, dan bawa ke IGD beserta label/nama bahan kimia.',
    verificationNote:
      'Bersumber dari Dokumen Klasifikasi GHS Lab Kimia SMAN 1 Malang. Penggunaan oleh siswa SMA wajib di bawah pendampingan langsung guru pembimbing.',
  },
  {
    code: 'GHS07',
    name: 'Harmful / Irritant',
    englishName: 'Berbahaya / Iritan (Tanda Seru)',
    shortDescription:
      'Bahan yang dapat menyebabkan iritasi kulit, mata, saluran pernapasan, reaksi alergi, atau toksisitas akut tingkat sedang.',
    accentHex: '#B45309',
    badgeBgClass: 'bg-amber-50',
    badgeTextClass: 'text-amber-900',
    badgeBorderClass: 'border-amber-200',
    primaryRisk: 'Iritasi mata dan kulit, iritasi saluran napas akibat debu/uap, serta keracunan bila tertelan (terutama garam Barium, Oksalat, Tembaga, dan Timbal).',
    focusEmergency: 'Bilas air 15 menit; hindari debu & uap; ventilasi baik',
    mandatoryPrevention: [
      'Hindari menghirup debu padatan saat menimbang; pastikan ventilasi laboratorium bekerja dengan baik.',
      'Gunakan jas lab, kacamata pelindung, masker debu/uap bila perlu, dan sarung tangan.',
      'Cuci tangan bersih dengan sabun setelah selesai praktikum.',
    ],
    emergencySteps: {
      skinEye:
        'Cuci kulit dengan air mengalir dan sabun selama 15 menit (untuk Iodium/I₂ dapat dibilas larutan Na₂S₂O₃ encer). Jika terkena mata, bilas air mengalir min. 15 menit tanpa menggosok mata; periksa medis bila iritasi menetap.',
      inhalationIngestion:
        'Terhirup debu/uap: pindah ke udara segar. Tertelan (terutama Barium Karbonat, Natrium Oksalat, Garam Tembaga/Timbal): bilas mulut & segera ke IGD.',
      fireExplosionSpill:
        'Gunakan APAR sesuai media terbakar di sekitar (Dry Chemical / CO₂ / air kabut). Khusus Sulfur terbakar: waspada gas SO₂ beracun.',
    },
    firstAidGeneral:
      'Bilas mata/kulit dengan air mengalir minimal 15 menit tanpa menggosok mata. Segera cari pertolongan medis bila tertelan atau iritasi berlanjut.',
    verificationNote:
      'Bersumber dari Dokumen Klasifikasi GHS Lab Kimia SMAN 1 Malang. Beberapa bahan memiliki bahaya ganda yang tercantum juga di GHS05, GHS08, atau GHS09.',
  },
  {
    code: 'GHS08',
    name: 'Health Hazard',
    englishName: 'Bahaya Kesehatan Kronis (Karsinogen, Mutagen, Reprotox & Logam Berat)',
    shortDescription:
      'Bahan dengan risiko efek kesehatan jangka panjang seperti karsinogenik, mutagenik, toksik reproduksi, kerusakan organ target, atau akumulasi logam berat.',
    accentHex: '#9D174D',
    badgeBgClass: 'bg-fuchsia-50',
    badgeTextClass: 'text-fuchsia-900',
    badgeBorderClass: 'border-fuchsia-200',
    primaryRisk: 'Efek kesehatan kronis (kanker, mutasi genetik, gangguan reproduksi, kerusakan tiroid/organ) akibat paparan berulang atau zat volatil/logam berat.',
    focusEmergency: 'Wajib lemari asam; hindari debu; substitusi bahan; limbah B3',
    mandatoryPrevention: [
      'Zat volatil atau menyublim (Benzene, Formaldehida, Methanol, Iodium) WAJIB dikerjakan di dalam lemari asam.',
      'Minimalkan pemakaian atau lakukan substitusi bahan berisiko tinggi (seperti Benzene) untuk praktikum tingkat SMA.',
      'Seluruh tisu, sarung tangan bekas, dan sisa larutan wajib dibuang ke wadah limbah B3.',
    ],
    emergencySteps: {
      skinEye:
        'Segera cuci bersih dengan air mengalir dan sabun min. 15 menit (lepas pakaian terkontaminasi). Jangan menyentuh wajah atau makan/minum sebelum cuci tangan menyeluruh. Jika terkena mata atau zat karsinogen/logam berat terserap kulit, periksakan ke dokter.',
      inhalationIngestion:
        'Jika terhirup uap atau debu zat kronis, segera pindah ke udara segar dan periksa medis. Jika tertelan, segera ke IGD bersama identitas bahan.',
      fireExplosionSpill:
        'Gunakan APAR sesuai sifat bahan (CO₂/Dry Chemical untuk organik). Seluruh tisu, sarung tangan, dan sisa larutan wajib dibuang ke wadah limbah B3.',
    },
    firstAidGeneral:
      'Dekontaminasi kulit dengan air dan sabun min. 15 menit; jangan makan/minum/menyentuh wajah sebelum bersih total; konsultasikan ke dokter/IGD.',
    verificationNote:
      'Bersumber dari Dokumen Klasifikasi GHS Lab Kimia SMAN 1 Malang. Pengelola laboratorium disarankan memprioritaskan substitusi bahan karsinogen untuk praktikum siswa.',
  },
  {
    code: 'GHS09',
    name: 'Environmental Hazard',
    englishName: 'Berbahaya bagi Lingkungan Perairan',
    shortDescription:
      'Bahan kimia (terutama logam berat, oksidator, dan halogen) yang beracun tinggi dan bertahan lama bagi organisme perairan bila dibuang ke saluran air.',
    accentHex: '#0F766E',
    badgeBgClass: 'bg-teal-50',
    badgeTextClass: 'text-teal-900',
    badgeBorderClass: 'border-teal-200',
    primaryRisk: 'Pencemaran air tanah dan ekosistem perairan akibat pembuangan logam berat (Hg, Pb, Cu, Zn, Cr, Ni, Co, As, Ag) atau larutan berbahaya ke wastafel.',
    focusEmergency: 'Dilarang buang ke wastafel; wajib tampung jerigen limbah B3',
    mandatoryPrevention: [
      'DILARANG KERAS membuang sisa larutan atau air bilasan pertama ke wastafel/got.',
      'Sediakan jerigen limbah B3 berlabel jelas dan pisahkan limbah logam berat dengan limbah organik.',
      'Serahkan limbah B3 terkumpul kepada pengelola limbah berizin.',
    ],
    emergencySteps: {
      skinEye:
        'Ikuti protokol kontak kulit/mata sesuai simbol bahaya lain yang menyertai bahan tersebut (GHS05/GHS06/GHS07/GHS08).',
      inhalationIngestion:
        'Ikuti protokol inhalasi/tertelan sesuai simbol bahaya penyerta bahan tersebut; bawa ke IGD bila terpapar bahan toksik.',
      fireExplosionSpill:
        'Serap tumpahan cairan dengan absorben/pasir, kumpulkan ke jerigen limbah B3 berlabel (pisahkan limbah logam berat & organik) untuk diserahkan ke pengelola limbah berizin. Saat memadamkan kebakaran, cegah air limpasan pemadam mengalir bebas ke saluran air umum.',
    },
    firstAidGeneral:
      'Penanganan paparan tubuh mengikuti simbol penyerta (GHS05/06/07/08). Penanganan lingkungan wajib mencegah limpasan masuk ke saluran pembuangan/got.',
    verificationNote:
      'Bersumber dari Dokumen Klasifikasi GHS Lab Kimia SMAN 1 Malang. Pastikan jerigen limbah B3 terlabel tersedia di setiap meja/area limbah laboratorium.',
  },
  {
    code: 'Non-GHS',
    name: 'Non-Hazardous',
    englishName: 'Tidak Memiliki Piktogram Bahaya Khusus',
    shortDescription:
      'Bahan laboratorium dan alat bantu yang tidak memiliki piktogram bahaya GHS khusus dalam kondisi normal, namun tetap memerlukan APD standar dan kewaspadaan reaksi kondisional.',
    accentHex: '#475569',
    badgeBgClass: 'bg-slate-100',
    badgeTextClass: 'text-slate-800',
    badgeBorderClass: 'border-slate-300',
    primaryRisk: 'Iritasi debu ringan, luka bakar panas (parafin/vaselin cair panas), tusukan serat kaca (glass wool), serta risiko gas beracun kondisional (HCN/H₂S) bila dicampur asam.',
    focusEmergency: 'APD standar lab; waspada reaksi kondisional (HCN / H₂S)',
    mandatoryPrevention: [
      'Tetap gunakan APD standar laboratorium (jas lab, kacamata pelindung bila diperlukan, dan sarung tangan saat menangani zat serbuk/alat uji B3).',
      'Kalium Ferisianat & Kalium Ferosianida JANGAN pernah dicampur asam kuat (melepas gas HCN mematikan).',
      'Besi(II) Sulfida (FeS) bereaksi dengan asam melepas gas H₂S beracun — wajib dikerjakan di lemari asam.',
      'Kertas Kobalt dan Kertas Timbal Asetat bekas pakai harus dibuang sebagai limbah B3.',
    ],
    emergencySteps: {
      skinEye:
        'Bilas dengan air mengalir 10–15 menit jika terjadi iritasi debu. Khusus Bulu Katja (Glass Wool): bilas air mengalir TANPA digosok agar serat kaca tidak menusuk kulit/mata. Untuk lelehan Parafin/Vaselin panas: dinginkan di air mengalir 15 menit.',
      inhalationIngestion:
        'Jika terpapar gas reaksi kondisional (HCN dari Ferisianat/Ferosianida + asam, atau H₂S dari FeS + asam), segera evakuasi ke udara segar dan rujuk segera ke IGD.',
      fireExplosionSpill:
        'Umumnya tidak mudah terbakar; untuk Parafin/Vaselin terbakar pakai APAR CO₂, Dry Chemical, atau busa (JANGAN siram air pada lilin/minyak panas).',
    },
    firstAidGeneral:
      'Bilas dengan air mengalir 10–15 menit untuk debu/lelehan panas; jangan gosok kulit/mata jika terkena glass wool. Waspadai reaksi dengan asam kuat.',
    verificationNote:
      'Bersumber dari Dokumen Klasifikasi GHS Lab Kimia SMAN 1 Malang. Beberapa item (Urea*, Magnesium Anhidrat, Silika Gel biru kobalt) memerlukan konfirmasi fisik/label oleh laboran.',
  },
];

export const GHS_CATEGORY_MAP: Record<GhsCode, GhsCategory> = GHS_CATEGORIES.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<GhsCode, GhsCategory>
);
