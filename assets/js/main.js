// --- FUNGSI MODAL (Lingkup Global untuk Atribut onclick HTML) ---

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// --- DATA PERNYATAAN MATERI GELEMBUNG BESAR UNTUK PILAR UTAMA K3L TI ---
const PILAR_BUBBLE_DATA = {
  kesehatan: {
    icon: '🖥️',
    tag: 'Pilar 01 • Kesehatan Kerja & Lingkungan Kerja Nyaman',
    title: 'Kesehatan Kerja',
    statement: 'Lingkungan kerja yang sehat dan ergonomis menjaga tubuh tetap bugar, mata tidak cepat lelah, serta pikiran tetap fokus saat bekerja dan belajar dengan perangkat TI.',
    points: [
      'Atur posisi duduk agar punggung bersandar nyaman, siku membentuk sudut 90°, dan layar berada sejajar pandangan mata.',
      'Terapkan Aturan 20-20-20 serta pastikan pencahayaan ruangan dan sirkulasi udara berjalan baik.',
      'Beri jeda istirahat singkat secara rutin untuk menjaga keseimbangan fisik dan kesehatan mental.'
    ]
  },
  keselamatan: {
    icon: '⚡',
    tag: 'Pilar 02 • Keselamatan Kerja & Ruang Lab Aman',
    title: 'Keselamatan Kerja',
    statement: 'Kedisiplinan mengikuti prosedur laboratorium, menjaga kerapian ruang kerja, dan memahami jalur evakuasi mencegah kecelakaan sejak sebelum terjadi.',
    points: [
      'Patuhi SOP penggunaan laboratorium komputer dan batasi akses ruang server hanya bagi pihak berwenang.',
      'Jaga area kerja tetap bersih, bebas tumpahan cairan, dan memiliki pencahayaan serta ventilasi yang memadai.',
      'Kenali jalur evakuasi, pintu keluar darurat, dan titik kumpul apabila terjadi situasi darurat.'
    ]
  },
  green: {
    icon: '🌱',
    tag: 'Pilar 03 • Green Computing & Efisiensi Energi',
    title: 'Green Computing',
    statement: 'Penggunaan perangkat TI dan ruang kerja yang hemat energi membantu menekan biaya operasional sekaligus mengurangi jejak karbon bagi lingkungan.',
    points: [
      'Aktifkan mode hemat daya (Sleep/Hibernate) pada komputer dan monitor saat tidak digunakan sementara.',
      'Matikan komputer, proyektor, dan perangkat pendukung setelah selesai digunakan.',
      'Optimalkan penggunaan layanan cloud dan atur suhu pendingin ruangan secara efisien.'
    ]
  },
  ewaste: {
    icon: '♻️',
    tag: 'Pilar 04 • Pengelolaan Limbah Elektronik (E-Waste)',
    title: 'Pengelolaan Limbah Elektronik',
    statement: 'Limbah elektronik bekas harus dipilah dan disalurkan secara tepat agar zat berbahaya di dalamnya tidak mencemari tanah, air, maupun udara lingkungan kerja.',
    points: [
      'Pisahkan baterai bekas, kabel rusak, charger, dan komponen PC bekas dari sampah domestik umum.',
      'Manfaatkan kembali komponen yang masih layak pakai atau serahkan ke pengelola limbah B3/e-waste resmi.'
    ]
  },
  siber: {
    icon: '🔒',
    tag: 'Pilar 05 • Keamanan & Keselamatan Siber',
    title: 'Keamanan & Keselamatan Siber',
    statement: 'Keamanan informasi dan akun digital melindungi data pribadi, riset, serta sistem kerja dari ancaman peretasan dan kebocoran data.',
    points: [
      'Gunakan kata sandi yang kuat serta aktifkan autentikasi dua langkah (2FA) pada akun penting.',
      'Waspadai tautan, lampiran, atau pesan mencurigakan yang mengarah pada phishing maupun malware.'
    ]
  },
  listrik: {
    icon: '🔌',
    tag: 'Pilar 06 • Keselamatan Kelistrikan & Penataan Kabel',
    title: 'Keselamatan Kelistrikan & Penataan Kabel',
    statement: 'Penataan kabel yang rapi dan sistem kelistrikan yang layak mencegah risiko tersandung, kejutan listrik, maupun korsleting di ruang kerja.',
    points: [
      'Rapikan kabel daya dan kabel jaringan menggunakan cable duct atau pelindung kabel agar tidak melintang di lantai.',
      'Pastikan stopkontak memiliki grounding yang baik serta gunakan UPS/stabilizer sesuai kapasitas beban.'
    ]
  },
  kebakaran: {
    icon: '🧯',
    tag: 'Pilar 07 • Proteksi Kebakaran & Ruangan',
    title: 'Proteksi Kebakaran & Ruangan',
    statement: 'Kesiapan alat pemadam khusus kelistrikan dan deteksi dini memastikan api kecil dapat dikendalikan cepat tanpa merusak fasilitas kerja.',
    points: [
      'Sediakan APAR jenis CO2 yang aman untuk peralatan elektronik dan periksa masa berlakunya secara rutin.',
      'Pastikan detektor asap berfungsi baik dan akses menuju pintu keluar selalu bebas hambatan.'
    ]
  },
  darurat: {
    icon: '🚨',
    tag: 'Pilar 08 • Tanggap Darurat & Backup Data',
    title: 'Tanggap Darurat & Backup Data',
    statement: 'Kesiapsiagaan menghadapi keadaan darurat dan pencadangan data rutin menjaga keselamatan jiwa sekaligus keberlangsungan pekerjaan penting.',
    points: [
      'Lakukan pencadangan (backup) data penting secara berkala di media terpisah agar aman dari gangguan teknis.',
      'Pahami langkah penyelamatan diri saat gempa bumi atau kebakaran serta simpan kontak darurat.'
    ]
  },
  budaya: {
    icon: '📋',
    tag: 'Pilar 09 • Budaya & Kebiasaan K3L',
    title: 'Budaya & Kebiasaan K3L',
    statement: 'Lingkungan kerja yang bagus tercipta ketika seluruh anggota membiasakan pengecekan rutin, saling mengingatkan, dan menanamkan kepedulian K3L setiap hari.',
    points: [
      'Lakukan pengecekan berkala terhadap kondisi meja kerja, kabel, pencahayaan, serta kebersihan ruangan.',
      'Rutin adakan edukasi dan diskusi singkat mengenai K3L bagi mahasiswa, staf, maupun rekan kerja.'
    ]
  }
};

function openPilarBubble(pilarKey) {
  const data = PILAR_BUBBLE_DATA[pilarKey];
  const backdrop = document.getElementById('pilar-bubble-backdrop');
  if (!data || !backdrop) return;

  document.getElementById('bubble-icon').textContent = data.icon;
  document.getElementById('bubble-tag').textContent = data.tag;
  document.getElementById('bubble-title').textContent = data.title;
  document.getElementById('bubble-statement').textContent = data.statement;
  const oldRef = document.getElementById('bubble-ref-container');
  if (oldRef) oldRef.remove();

  const pointsList = document.getElementById('bubble-points');
  pointsList.innerHTML = '';
  data.points.forEach((pt) => {
    const li = document.createElement('li');
    li.textContent = pt;
    pointsList.appendChild(li);
  });

  backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePilarBubble() {
  const backdrop = document.getElementById('pilar-bubble-backdrop');
  if (backdrop) {
    backdrop.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal-overlay')) {
      event.target.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
    if (event.target.id === 'pilar-bubble-backdrop') {
      closePilarBubble();
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach((modal) => {
        modal.classList.remove('active');
      });
      closePilarBubble();
      document.body.style.overflow = 'auto';
    }
  });
});

// --- DATA MATERI BERGELEMBUNG LENGKAP BERBASIS JURNAL ILMIAH ---
const MATERI_BUBBLE_DATA = {
  landasan: {
    icon: '📜',
    tag: 'Materi 01 • Pengertian K3',
    title: 'Pengertian Keselamatan dan Kesehatan Kerja (K3)',
    statement: 'K3 adalah segala kegiatan untuk menjamin dan melindungi keselamatan serta kesehatan tenaga kerja melalui pencegahan kecelakaan kerja dan penyakit akibat kerja. Di Indonesia, landasan utamanya adalah Undang-Undang No. 1 Tahun 1970 tentang Keselamatan Kerja.',
    points: [
      'Keselamatan Kerja (Safety) berfokus mencegah kecelakaan yang dapat menyebabkan cedera, cacat, atau kematian di tempat kerja.',
      'Kesehatan Kerja (Health) bertujuan mencegah penyakit akibat kerja serta memelihara kesehatan fisik dan mental pekerja sehari-hari.',
      'Di lingkungan Teknologi Informasi, K3 mencakup risiko listrik, ergonomi layar (CVS), radiasi, limbah elektronik (e-waste), kebakaran dari perangkat, serta keamanan ruang server dan data.',
      'Setiap orang di laboratorium, ruang kelas, maupun kantor TI wajib memahami konsep dasar K3 agar dapat bekerja dengan aman dan nyaman.'
    ],
    refTitle: 'Dasar Hukum',
    refLabel: 'Undang-Undang No. 1 Tahun 1970 tentang Keselamatan Kerja',
    refUrl: 'https://peraturan.bpk.go.id/Details/47608/uu-no-1-tahun-1970'
  },
  laboratorium: {
    icon: '🎯',
    tag: 'Materi 02 • Tujuan Penerapan K3',
    title: 'Tujuan Penerapan Keselamatan dan Kesehatan Kerja',
    statement: 'Penerapan K3 memiliki tujuan utama melindungi sumber daya manusia, menjaga kelangsungan proses kerja, serta menciptakan tempat kerja yang aman, sehat, nyaman, dan produktif.',
    points: [
      'Melindungi tenaga kerja dari segala risiko kecelakaan dan penyakit akibat kerja agar mereka dapat bekerja dengan aman, sehat, dan nyaman.',
      'Menjamin keselamatan setiap orang yang berada di tempat kerja, termasuk mahasiswa, dosen, teknisi, pengunjung, dan pihak ketiga.',
      'Menjaga sumber produksi dan aset (komputer, server, peralatan lab) agar tetap berjalan lancar dan mengurangi kerugian material akibat insiden.',
      'Meningkatkan produktivitas dan kesejahteraan pekerja, serta membentuk budaya kerja yang tertib dan bertanggung jawab.'
    ],
    refTitle: 'Referensi',
    refLabel: 'Tujuan K3 menurut praktik standar industri dan regulasi ketenagakerjaan',
    refUrl: ''
  },
  ergonomi: {
    icon: '📋',
    tag: 'Materi 03 • Prosedur & Hierarki Pengendalian',
    title: 'Prosedur Penerapan K3 & Hierarki Pengendalian Risiko',
    statement: 'Penerapan K3 mengikuti alur sistematis: identifikasi bahaya, penilaian risiko, pengendalian, monitoring, hingga evaluasi. Hierarki pengendalian menentukan prioritas tindakan dari yang paling efektif hingga yang bersifat pelindung individu.',
    points: [
      'Alur utama: Identifikasi bahaya → Penilaian risiko (HIRARC) → Pengendalian → Monitoring & evaluasi → Perbaikan berkelanjutan.',
      'Hierarki pengendalian (dari paling efektif ke paling rendah): 1) Eliminasi sumber bahaya, 2) Substitusi dengan yang lebih aman, 3) Rekayasa teknik (engineering control), 4) Pengendalian administratif (SOP, pelatihan, jadwal), 5) Alat Pelindung Diri (APD).',
      'APD adalah pilihan terakhir karena hanya melindungi individu, bukan menghilangkan sumber bahaya. Selalu prioritaskan eliminasi dan rekayasa teknik terlebih dahulu.',
      'Contoh di lab TI: rapihkan kabel (eliminasi tripping), gunakan UPS & grounding (rekayasa), buat SOP pemakaian lab, dan sediakan APAR CO2 serta sepatu anti-statis.'
    ],
    refTitle: 'Referensi',
    refLabel: 'Hierarki Pengendalian Risiko — praktik standar K3 (ILO / OSHA)',
    refUrl: ''
  },
  lingkungan: {
    icon: '🦺',
    tag: 'Materi 04 • Alat Pelindung Diri (APD)',
    title: 'Alat Pelindung Diri (APD) di Tempat Kerja',
    statement: 'APD adalah perlengkapan yang wajib digunakan untuk melindungi sebagian atau seluruh tubuh dari potensi bahaya di tempat kerja. Pemilihan APD harus sesuai jenis risiko yang dihadapi dan digunakan dengan benar.',
    points: [
      'Helm pengaman melindungi kepala dari benturan dan benda jatuh. Kacamata pelindung menjaga mata dari debu, percikan, dan radiasi layar berlebih.',
      'Masker/respirator menyaring debu, asap, dan gas. Sarung tangan melindungi tangan dari luka, panas, listrik statis, dan bahan kimia.',
      'Sepatu keselamatan melindungi kaki dari benda tajam, berat, dan lantai licin. Rompi reflektif meningkatkan visibilitas di area gelap atau lalu lintas.',
      'Body harness mencegah jatuh saat bekerja di ketinggian (misalnya instalasi kabel di atas plafon). Gunakan APD yang sesuai standar dan periksa kondisinya secara berkala.'
    ],
    refTitle: 'Referensi',
    refLabel: 'Jenis dan fungsi APD sesuai standar keselamatan kerja',
    refUrl: ''
  },
  darurat: {
    icon: '🚨',
    tag: 'Materi 05 • Rambu K3 & Tanggap Darurat',
    title: 'Rambu-Rambu K3 dan Langkah Tanggap Darurat',
    statement: 'Rambu K3 menyampaikan informasi bahaya dan instruksi keselamatan secara visual. Setiap orang di tempat kerja wajib memahami arti rambu dan prosedur tanggap darurat, khususnya saat kebakaran atau evakuasi.',
    points: [
      'Empat jenis rambu utama: Merah = Larangan, Kuning = Peringatan bahaya, Biru = Perintah wajib, Hijau = Kondisi aman / jalur evakuasi / P3K / titik kumpul.',
      'Saat kebakaran: tetap tenang → aktifkan alarm → gunakan APAR jika aman dan terlatih → evakuasi melalui jalur darurat (jangan gunakan lift) → kumpul di titik kumpul → hubungi petugas.',
      'Pastikan jalur evakuasi selalu bersih dan tidak terhalang, APAR mudah diakses dan masih valid, serta simulasi kebakaran dilakukan secara berkala.',
      'Di laboratorium TI, perhatikan risiko korsleting listrik dan overheat perangkat. Matikan sumber listrik utama jika aman sebelum memadamkan api kecil.'
    ],
    refTitle: 'Referensi',
    refLabel: 'Standar rambu K3 dan prosedur tanggap darurat kebakaran',
    refUrl: ''
  },
  budaya: {
    icon: '⚙️',
    tag: 'Materi 06 • Makna Logo K3 & Budaya Keselamatan',
    title: 'Makna Logo K3 dan Budaya Keselamatan Kerja',
    statement: 'Logo K3 memiliki makna mendalam yang mencerminkan semangat perlindungan tenaga kerja. Budaya K3 terbentuk ketika seluruh pihak menjadikan keselamatan sebagai kebiasaan dan tanggung jawab bersama sehari-hari.',
    points: [
      'Palang (+) melambangkan bebas dari kecelakaan dan penyakit akibat kerja. Warna hijau = selamat, sehat, dan sejahtera. Warna putih = bersih dan suci (lingkungan serta niat).',
      'Roda gigi melambangkan bekerja dengan kesegaran jasmani dan rohani. Sebelas gigi roda mewakili 11 bab dalam Undang-Undang No. 1 Tahun 1970 tentang Keselamatan Kerja.',
      'Budaya K3 dibangun lewat safety induction, pelatihan berkala, saling mengingatkan, pelaporan near-miss (hampir celaka), dan komitmen nyata dari pimpinan hingga seluruh pekerja/mahasiswa.',
      'Di lingkungan TI, budaya ini mencakup juga disiplin penggunaan perangkat, kerapian kabel, istirahat mata, dan kesadaran keamanan siber sebagai bagian dari keselamatan kerja modern.'
    ],
    refTitle: 'Referensi',
    refLabel: 'Makna resmi logo K3 Indonesia dan penerapan budaya keselamatan',
    refUrl: ''
  }
};

function openMateriBubble(materiKey) {
  const data = MATERI_BUBBLE_DATA[materiKey];
  const backdrop = document.getElementById('pilar-bubble-backdrop');
  if (!data || !backdrop) return;

  document.getElementById('bubble-icon').textContent = data.icon;
  document.getElementById('bubble-tag').textContent = data.tag;
  document.getElementById('bubble-title').textContent = data.title;
  document.getElementById('bubble-statement').textContent = data.statement;


  const pointsList = document.getElementById('bubble-points');
  pointsList.innerHTML = '';
  data.points.forEach((pt) => {
    const li = document.createElement('li');
    li.textContent = pt;
    pointsList.appendChild(li);
  });

  const existingRef = document.getElementById('bubble-ref-container');
  if (existingRef) {
    existingRef.remove();
  }

  if (data.refUrl) {
    const refDiv = document.createElement('div');
    refDiv.id = 'bubble-ref-container';
    refDiv.className = 'bubble-ref-box';
    refDiv.innerHTML = `
      <div><strong>Referensi Utama (${data.refTitle}):</strong></div>
      <a href="${data.refUrl}" target="_blank" rel="noopener noreferrer" class="bubble-ref-link">
        🔗 ${data.refLabel} &nearr;
      </a>
    `;
    pointsList.insertAdjacentElement('afterend', refDiv);
  }

  backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}
