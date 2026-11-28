/* =============================================================
   SuratKu — script.js
   Handles: document definitions, wizard rendering, validation,
   live preview, localStorage persistence, copy & print.
   ============================================================= */

"use strict";

/* ============================================================
   1. DOCUMENT DEFINITIONS
   Each document has: id, title, icon (SVG path data), color,
   description, steps (wizard pages), and a template function.
   ============================================================ */

const DOCUMENTS = [

  /* ---- 1. SURAT KUASA ---- */
  {
    id: "surat_kuasa",
    title: "Surat Kuasa",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    color: "blue",
    description: "Pemberian kuasa kepada seseorang untuk bertindak atas nama pemberi kuasa.",
    steps: [
      {
        title: "Data Pemberi Kuasa",
        fields: [
          { id: "nama_pemberi", label: "Nama Lengkap Pemberi Kuasa", type: "text", required: true, placeholder: "contoh: Budi Santoso" },
          { id: "nik_pemberi",  label: "NIK Pemberi Kuasa", type: "text", required: true, placeholder: "16 digit NIK", validate: "nik" },
          { id: "alamat_pemberi", label: "Alamat Pemberi Kuasa", type: "textarea", required: true, placeholder: "Jl. ... No. ..., Kota ..." },
          { id: "pekerjaan_pemberi", label: "Pekerjaan", type: "text", required: true, placeholder: "Wiraswasta / Pegawai Swasta / dll" },
        ]
      },
      {
        title: "Data Penerima Kuasa",
        fields: [
          { id: "nama_penerima", label: "Nama Lengkap Penerima Kuasa", type: "text", required: true, placeholder: "contoh: Siti Rahayu" },
          { id: "nik_penerima",  label: "NIK Penerima Kuasa", type: "text", required: true, placeholder: "16 digit NIK", validate: "nik" },
          { id: "alamat_penerima", label: "Alamat Penerima Kuasa", type: "textarea", required: true, placeholder: "Jl. ... No. ..., Kota ..." },
          { id: "pekerjaan_penerima", label: "Pekerjaan", type: "text", required: true, placeholder: "Advokat / Pegawai / dll" },
        ]
      },
      {
        title: "Hal Kuasa & Tanda Tangan",
        fields: [
          { id: "hal_kuasa", label: "Keperluan / Hal Kuasa", type: "textarea", required: true, placeholder: "Mengurus sertifikat tanah dengan nomor ... di BPN ..." },
          { id: "tempat_ttd",  label: "Tempat Penandatanganan", type: "text", required: true, placeholder: "Jakarta" },
          { id: "tanggal_ttd", label: "Tanggal Penandatanganan", type: "date", required: true, validate: "date" },
        ]
      }
    ],
    template: (d) => `
<div class="doc-title">SURAT KUASA</div>
<div class="doc-subtitle">Nomor: SK-${formatDate(d.tanggal_ttd, "num") || "____"}</div>
<div class="doc-divider"></div>
<div class="doc-section">
  Yang bertanda tangan di bawah ini:
</div>
<div class="doc-parties">
  <table>
    <tr><td style="width:140px">Nama</td><td>: <strong>${v(d.nama_pemberi)}</strong></td></tr>
    <tr><td>NIK</td><td>: ${v(d.nik_pemberi)}</td></tr>
    <tr><td>Pekerjaan</td><td>: ${v(d.pekerjaan_pemberi)}</td></tr>
    <tr><td>Alamat</td><td>: ${v(d.alamat_pemberi)}</td></tr>
  </table>
  <p style="margin:10px 0">Selanjutnya disebut sebagai <strong>PEMBERI KUASA</strong>.</p>
  <p>Dengan ini memberikan kuasa penuh kepada:</p>
  <table>
    <tr><td style="width:140px">Nama</td><td>: <strong>${v(d.nama_penerima)}</strong></td></tr>
    <tr><td>NIK</td><td>: ${v(d.nik_penerima)}</td></tr>
    <tr><td>Pekerjaan</td><td>: ${v(d.pekerjaan_penerima)}</td></tr>
    <tr><td>Alamat</td><td>: ${v(d.alamat_penerima)}</td></tr>
  </table>
  <p style="margin:10px 0">Selanjutnya disebut sebagai <strong>PENERIMA KUASA</strong>.</p>
</div>
<div class="doc-pasal">— KUASA —</div>
<div class="doc-section">
  <p>Untuk dan atas nama PEMBERI KUASA, melakukan segala tindakan hukum yang diperlukan berkenaan dengan:</p>
  <p style="margin:10px 0 10px 20px; font-style:italic">${v(d.hal_kuasa)}</p>
  <p>PENERIMA KUASA berwenang untuk menandatangani surat-surat, menghadap kepada pejabat yang berwenang, memberikan keterangan, mengajukan permohonan, dan melakukan segala sesuatunya yang dianggap perlu sehubungan dengan kuasa tersebut di atas.</p>
</div>
<div class="doc-pasal">— PENUTUP —</div>
<div class="doc-section">
  <p>Surat kuasa ini dibuat dan ditandatangani di <strong>${v(d.tempat_ttd)}</strong>, pada tanggal <strong>${formatDate(d.tanggal_ttd)}</strong>.</p>
</div>
<br/>
<table style="width:100%;font-size:12px">
  <tr>
    <td style="width:50%;text-align:center">
      <p>Pemberi Kuasa,</p>
      <br/><br/><br/>
      <p><strong>( ${v(d.nama_pemberi)} )</strong></p>
    </td>
    <td style="text-align:center">
      <p>Penerima Kuasa,</p>
      <br/><br/><br/>
      <p><strong>( ${v(d.nama_penerima)} )</strong></p>
    </td>
  </tr>
</table>
`
  },

  /* ---- 2. PERJANJIAN SEWA-MENYEWA ---- */
  {
    id: "sewa_menyewa",
    title: "Perjanjian Sewa-Menyewa",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    color: "green",
    description: "Perjanjian sewa antara pemilik dan penyewa atas properti atau aset tertentu.",
    steps: [
      {
        title: "Data Pihak Pertama (Pemilik)",
        fields: [
          { id: "nama_pihak1", label: "Nama Lengkap Pemilik", type: "text", required: true, placeholder: "contoh: Ahmad Fauzi" },
          { id: "nik_pihak1",  label: "NIK Pemilik", type: "text", required: true, placeholder: "16 digit NIK", validate: "nik" },
          { id: "alamat_pihak1", label: "Alamat Pemilik", type: "textarea", required: true },
        ]
      },
      {
        title: "Data Pihak Kedua (Penyewa)",
        fields: [
          { id: "nama_pihak2", label: "Nama Lengkap Penyewa", type: "text", required: true, placeholder: "contoh: Rina Kusuma" },
          { id: "nik_pihak2",  label: "NIK Penyewa", type: "text", required: true, placeholder: "16 digit NIK", validate: "nik" },
          { id: "alamat_pihak2", label: "Alamat Penyewa", type: "textarea", required: true },
        ]
      },
      {
        title: "Objek & Ketentuan Sewa",
        fields: [
          { id: "objek_sewa",   label: "Objek yang Disewakan", type: "textarea", required: true, placeholder: "Ruko / Rumah tinggal di Jl. ... No. ..., Kota ..." },
          { id: "harga_sewa",   label: "Harga Sewa (Rp)", type: "text", required: true, placeholder: "Rp 24.000.000", validate: "rupiah" },
          { id: "periode_sewa", label: "Jangka Waktu Sewa", type: "text", required: true, placeholder: "1 tahun (12 bulan)" },
          { id: "tanggal_mulai",label: "Tanggal Mulai Sewa", type: "date", required: true, validate: "date" },
          { id: "tanggal_akhir",label: "Tanggal Akhir Sewa",  type: "date", required: true, validate: "date" },
        ]
      },
      {
        title: "Ketentuan Tambahan & Tanda Tangan",
        fields: [
          { id: "ketentuan_tambahan", label: "Ketentuan Tambahan (opsional)", type: "textarea", required: false, placeholder: "Penyewa bertanggung jawab atas kerusakan ..." },
          { id: "tempat_ttd",  label: "Tempat Penandatanganan", type: "text", required: true, placeholder: "Surabaya" },
          { id: "tanggal_ttd", label: "Tanggal Penandatanganan", type: "date", required: true, validate: "date" },
        ]
      }
    ],
    template: (d) => `
<div class="doc-title">PERJANJIAN SEWA-MENYEWA</div>
<div class="doc-subtitle">Nomor: PSM-${formatDate(d.tanggal_ttd, "num") || "____"}</div>
<div class="doc-divider"></div>
<div class="doc-section">
  <p>Perjanjian Sewa-Menyewa ini (<strong>"Perjanjian"</strong>) dibuat dan ditandatangani di <strong>${v(d.tempat_ttd)}</strong>, pada tanggal <strong>${formatDate(d.tanggal_ttd)}</strong>, oleh dan antara:</p>
</div>
<div class="doc-parties">
  <table>
    <tr><td style="width:140px">Nama</td><td>: <strong>${v(d.nama_pihak1)}</strong></td></tr>
    <tr><td>NIK</td><td>: ${v(d.nik_pihak1)}</td></tr>
    <tr><td>Alamat</td><td>: ${v(d.alamat_pihak1)}</td></tr>
  </table>
  <p style="margin:8px 0">Selanjutnya disebut <strong>PIHAK PERTAMA (Pemilik)</strong>.</p>
  <table>
    <tr><td style="width:140px">Nama</td><td>: <strong>${v(d.nama_pihak2)}</strong></td></tr>
    <tr><td>NIK</td><td>: ${v(d.nik_pihak2)}</td></tr>
    <tr><td>Alamat</td><td>: ${v(d.alamat_pihak2)}</td></tr>
  </table>
  <p style="margin:8px 0">Selanjutnya disebut <strong>PIHAK KEDUA (Penyewa)</strong>.</p>
  <p>Para pihak telah sepakat untuk membuat Perjanjian Sewa-Menyewa dengan ketentuan sebagai berikut:</p>
</div>
<div class="doc-pasal">PASAL 1 — OBJEK SEWA</div>
<div class="doc-section">
  <p>PIHAK PERTAMA dengan ini menyewakan kepada PIHAK KEDUA, dan PIHAK KEDUA menerima sewa dari PIHAK PERTAMA, berupa:</p>
  <p style="margin:8px 0 8px 20px;font-style:italic">${v(d.objek_sewa)}</p>
</div>
<div class="doc-pasal">PASAL 2 — JANGKA WAKTU</div>
<div class="doc-section">
  <p>Sewa-menyewa ini berlaku selama <strong>${v(d.periode_sewa)}</strong>, terhitung mulai tanggal <strong>${formatDate(d.tanggal_mulai)}</strong> sampai dengan tanggal <strong>${formatDate(d.tanggal_akhir)}</strong>.</p>
  <p style="margin-top:6px">Apabila PIHAK KEDUA berkeinginan untuk memperpanjang jangka waktu sewa, maka PIHAK KEDUA wajib memberitahukan kepada PIHAK PERTAMA paling lambat 30 (tiga puluh) hari sebelum jangka waktu sewa berakhir.</p>
</div>
<div class="doc-pasal">PASAL 3 — HARGA SEWA</div>
<div class="doc-section">
  <p>Harga sewa yang disepakati adalah sebesar <strong>${v(d.harga_sewa)}</strong> untuk seluruh jangka waktu sewa sebagaimana dimaksud dalam Pasal 2.</p>
  <p style="margin-top:6px">Pembayaran dilakukan oleh PIHAK KEDUA kepada PIHAK PERTAMA pada saat penandatanganan Perjanjian ini atau sesuai kesepakatan para pihak.</p>
</div>
<div class="doc-pasal">PASAL 4 — KEWAJIBAN DAN HAK PARA PIHAK</div>
<div class="doc-section">
  <p><strong>Kewajiban PIHAK PERTAMA:</strong></p>
  <ol style="padding-left:18px;margin-top:4px">
    <li>Menyerahkan objek sewa dalam keadaan baik dan layak pakai.</li>
    <li>Menjamin PIHAK KEDUA dapat menikmati objek sewa selama jangka waktu perjanjian.</li>
    <li>Menanggung biaya perbaikan besar atas kerusakan yang bukan disebabkan oleh PIHAK KEDUA.</li>
  </ol>
  <p style="margin-top:8px"><strong>Kewajiban PIHAK KEDUA:</strong></p>
  <ol style="padding-left:18px;margin-top:4px">
    <li>Membayar harga sewa sebagaimana disepakati.</li>
    <li>Menggunakan objek sewa sesuai peruntukannya.</li>
    <li>Merawat dan menjaga objek sewa dengan baik.</li>
    <li>Menanggung biaya perbaikan ringan akibat pemakaian sehari-hari.</li>
  </ol>
</div>
${d.ketentuan_tambahan ? `<div class="doc-pasal">PASAL 5 — KETENTUAN TAMBAHAN</div><div class="doc-section"><p>${d.ketentuan_tambahan}</p></div>` : ""}
<div class="doc-pasal">PASAL ${d.ketentuan_tambahan ? "6" : "5"} — PENYELESAIAN SENGKETA</div>
<div class="doc-section">
  <p>Apabila terjadi perselisihan dalam pelaksanaan Perjanjian ini, Para Pihak akan menyelesaikannya secara musyawarah. Apabila musyawarah tidak mencapai mufakat, Para Pihak sepakat untuk menyelesaikan melalui Pengadilan Negeri yang berwenang.</p>
</div>
<div class="doc-pasal">PASAL ${d.ketentuan_tambahan ? "7" : "6"} — PENUTUP</div>
<div class="doc-section">
  <p>Perjanjian ini dibuat dalam rangkap 2 (dua), masing-masing bermaterai cukup dan mempunyai kekuatan hukum yang sama.</p>
</div>
<br/>
<table style="width:100%;font-size:12px">
  <tr>
    <td style="width:50%;text-align:center"><p>PIHAK PERTAMA (Pemilik),</p><br/><br/><br/><p><strong>( ${v(d.nama_pihak1)} )</strong></p></td>
    <td style="text-align:center"><p>PIHAK KEDUA (Penyewa),</p><br/><br/><br/><p><strong>( ${v(d.nama_pihak2)} )</strong></p></td>
  </tr>
</table>
`
  },

  /* ---- 3. PERJANJIAN KERJA SAMA ---- */
  {
    id: "kerja_sama",
    title: "Perjanjian Kerja Sama",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    color: "purple",
    description: "Perjanjian kerja sama bisnis antara dua pihak atau badan usaha.",
    steps: [
      {
        title: "Data Pihak Pertama",
        fields: [
          { id: "nama_pihak1",    label: "Nama / Nama Perusahaan Pihak Pertama", type: "text", required: true },
          { id: "jabatan_pihak1", label: "Jabatan (jika mewakili badan usaha)", type: "text", required: false, placeholder: "Direktur / Pemilik" },
          { id: "alamat_pihak1",  label: "Alamat", type: "textarea", required: true },
        ]
      },
      {
        title: "Data Pihak Kedua",
        fields: [
          { id: "nama_pihak2",    label: "Nama / Nama Perusahaan Pihak Kedua", type: "text", required: true },
          { id: "jabatan_pihak2", label: "Jabatan (jika mewakili badan usaha)", type: "text", required: false, placeholder: "Direktur / Pemilik" },
          { id: "alamat_pihak2",  label: "Alamat", type: "textarea", required: true },
        ]
      },
      {
        title: "Ruang Lingkup & Ketentuan",
        fields: [
          { id: "ruang_lingkup",  label: "Ruang Lingkup Kerja Sama", type: "textarea", required: true, placeholder: "Distribusi produk / Penyediaan jasa ..." },
          { id: "jangka_waktu",   label: "Jangka Waktu Perjanjian", type: "text", required: true, placeholder: "1 tahun sejak tanggal penandatanganan" },
          { id: "bagi_hasil",     label: "Pembagian Hasil / Keuntungan", type: "textarea", required: false, placeholder: "50:50 / sesuai kontribusi modal" },
        ]
      },
      {
        title: "Tanda Tangan",
        fields: [
          { id: "tempat_ttd",  label: "Tempat Penandatanganan", type: "text", required: true },
          { id: "tanggal_ttd", label: "Tanggal Penandatanganan", type: "date", required: true, validate: "date" },
        ]
      }
    ],
    template: (d) => `
<div class="doc-title">PERJANJIAN KERJA SAMA</div>
<div class="doc-subtitle">Nomor: PKS-${formatDate(d.tanggal_ttd, "num") || "____"}</div>
<div class="doc-divider"></div>
<div class="doc-section">
  <p>Perjanjian Kerja Sama ini dibuat dan ditandatangani di <strong>${v(d.tempat_ttd)}</strong>, pada tanggal <strong>${formatDate(d.tanggal_ttd)}</strong>, oleh dan antara:</p>
</div>
<div class="doc-parties">
  <table>
    <tr><td style="width:140px">Nama</td><td>: <strong>${v(d.nama_pihak1)}</strong></td></tr>
    ${d.jabatan_pihak1 ? `<tr><td>Jabatan</td><td>: ${d.jabatan_pihak1}</td></tr>` : ""}
    <tr><td>Alamat</td><td>: ${v(d.alamat_pihak1)}</td></tr>
  </table>
  <p style="margin:8px 0">Selanjutnya disebut <strong>PIHAK PERTAMA</strong>.</p>
  <table>
    <tr><td style="width:140px">Nama</td><td>: <strong>${v(d.nama_pihak2)}</strong></td></tr>
    ${d.jabatan_pihak2 ? `<tr><td>Jabatan</td><td>: ${d.jabatan_pihak2}</td></tr>` : ""}
    <tr><td>Alamat</td><td>: ${v(d.alamat_pihak2)}</td></tr>
  </table>
  <p style="margin:8px 0">Selanjutnya disebut <strong>PIHAK KEDUA</strong>.</p>
  <p>Para Pihak secara bersama-sama disebut <strong>"Para Pihak"</strong>. Para Pihak sepakat untuk mengadakan Perjanjian Kerja Sama dengan ketentuan sebagai berikut:</p>
</div>
<div class="doc-pasal">PASAL 1 — RUANG LINGKUP</div>
<div class="doc-section">
  <p>Para Pihak sepakat untuk melakukan kerja sama dalam bidang:</p>
  <p style="margin:8px 0 8px 20px;font-style:italic">${v(d.ruang_lingkup)}</p>
</div>
<div class="doc-pasal">PASAL 2 — JANGKA WAKTU</div>
<div class="doc-section">
  <p>Perjanjian ini berlaku selama <strong>${v(d.jangka_waktu)}</strong> dan dapat diperpanjang atas persetujuan tertulis dari Para Pihak.</p>
</div>
${d.bagi_hasil ? `<div class="doc-pasal">PASAL 3 — BAGI HASIL</div><div class="doc-section"><p>Pembagian hasil atau keuntungan dari kerja sama ini adalah: <strong>${d.bagi_hasil}</strong>, kecuali ditentukan lain atas kesepakatan Para Pihak.</p></div>` : ""}
<div class="doc-pasal">PASAL ${d.bagi_hasil ? "4" : "3"} — KEWAJIBAN PARA PIHAK</div>
<div class="doc-section">
  <p>Masing-masing pihak berkewajiban untuk: (a) melaksanakan kewajibannya dengan itikad baik; (b) memberikan informasi yang relevan dan diperlukan oleh pihak lain; (c) menjaga kerahasiaan informasi yang bersifat rahasia.</p>
</div>
<div class="doc-pasal">PASAL ${d.bagi_hasil ? "5" : "4"} — PENYELESAIAN SENGKETA</div>
<div class="doc-section">
  <p>Setiap perselisihan yang timbul dari atau sehubungan dengan Perjanjian ini akan diselesaikan melalui musyawarah. Apabila tidak tercapai kesepakatan, Para Pihak memilih penyelesaian melalui Pengadilan Negeri setempat.</p>
</div>
<br/>
<table style="width:100%;font-size:12px">
  <tr>
    <td style="width:50%;text-align:center"><p>PIHAK PERTAMA,</p><br/><br/><br/><p><strong>( ${v(d.nama_pihak1)} )</strong></p></td>
    <td style="text-align:center"><p>PIHAK KEDUA,</p><br/><br/><br/><p><strong>( ${v(d.nama_pihak2)} )</strong></p></td>
  </tr>
</table>
`
  },

  /* ---- 4. SURAT PERNYATAAN ---- */
  {
    id: "surat_pernyataan",
    title: "Surat Pernyataan",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
    color: "orange",
    description: "Pernyataan tertulis bermaterai mengenai suatu fakta atau kesanggupan.",
    steps: [
      {
        title: "Data Pembuat Pernyataan",
        fields: [
          { id: "nama_penyataan", label: "Nama Lengkap", type: "text", required: true },
          { id: "nik_pernyataan", label: "NIK", type: "text", required: true, validate: "nik" },
          { id: "tempat_lahir",   label: "Tempat Lahir", type: "text", required: true },
          { id: "tanggal_lahir",  label: "Tanggal Lahir", type: "date", required: true, validate: "date" },
          { id: "alamat_pernyataan", label: "Alamat Lengkap", type: "textarea", required: true },
          { id: "pekerjaan_pernyataan", label: "Pekerjaan", type: "text", required: true },
        ]
      },
      {
        title: "Isi Pernyataan",
        fields: [
          { id: "judul_pernyataan", label: "Judul Pernyataan (opsional)", type: "text", required: false, placeholder: "contoh: Pernyataan Kesanggupan / Pernyataan Kepemilikan" },
          { id: "isi_pernyataan",   label: "Isi Pernyataan", type: "textarea", required: true, placeholder: "Menyatakan dengan sesungguhnya bahwa ..." },
          { id: "tempat_ttd",  label: "Tempat Penandatanganan", type: "text", required: true },
          { id: "tanggal_ttd", label: "Tanggal", type: "date", required: true, validate: "date" },
        ]
      }
    ],
    template: (d) => `
<div class="doc-title">SURAT PERNYATAAN${d.judul_pernyataan ? "<br/>" + d.judul_pernyataan.toUpperCase() : ""}</div>
<div class="doc-divider"></div>
<div class="doc-section">
  <p>Yang bertanda tangan di bawah ini:</p>
</div>
<div class="doc-parties">
  <table>
    <tr><td style="width:160px">Nama Lengkap</td><td>: <strong>${v(d.nama_penyataan)}</strong></td></tr>
    <tr><td>NIK</td><td>: ${v(d.nik_pernyataan)}</td></tr>
    <tr><td>Tempat, Tgl Lahir</td><td>: ${v(d.tempat_lahir)}, ${formatDate(d.tanggal_lahir)}</td></tr>
    <tr><td>Pekerjaan</td><td>: ${v(d.pekerjaan_pernyataan)}</td></tr>
    <tr><td>Alamat</td><td>: ${v(d.alamat_pernyataan)}</td></tr>
  </table>
</div>
<div class="doc-section" style="margin-top:14px">
  <p>Dengan ini menyatakan dengan sesungguhnya dan penuh tanggung jawab bahwa:</p>
  <p style="margin:10px 0 10px 20px;font-style:italic">${v(d.isi_pernyataan)}</p>
  <p>Demikian Surat Pernyataan ini dibuat dengan sebenar-benarnya, dalam keadaan sadar dan tanpa paksaan dari pihak manapun, untuk dapat dipergunakan sebagaimana mestinya.</p>
  <p style="margin-top:10px">Apabila di kemudian hari pernyataan ini terbukti tidak benar, saya bersedia bertanggung jawab sepenuhnya dan menerima segala akibat hukum yang berlaku.</p>
</div>
<br/>
<table style="width:100%;font-size:12px">
  <tr>
    <td style="text-align:right; padding-right:40px">
      <p>${v(d.tempat_ttd)}, ${formatDate(d.tanggal_ttd)}</p>
      <p>Yang membuat pernyataan,</p>
      <br/><br/><br/>
      <p><strong>( ${v(d.nama_penyataan)} )</strong></p>
    </td>
  </tr>
</table>
`
  },

  /* ---- 5. SURAT PERJANJIAN UTANG PIUTANG ---- */
  {
    id: "utang_piutang",
    title: "Perjanjian Utang Piutang",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    color: "red",
    description: "Perjanjian pinjam-meminjam uang antara kreditur dan debitur secara resmi.",
    steps: [
      {
        title: "Data Pemberi Pinjaman (Kreditur)",
        fields: [
          { id: "nama_kreditur",    label: "Nama Lengkap Kreditur", type: "text", required: true },
          { id: "nik_kreditur",     label: "NIK Kreditur", type: "text", required: true, validate: "nik" },
          { id: "alamat_kreditur",  label: "Alamat Kreditur", type: "textarea", required: true },
        ]
      },
      {
        title: "Data Penerima Pinjaman (Debitur)",
        fields: [
          { id: "nama_debitur",    label: "Nama Lengkap Debitur", type: "text", required: true },
          { id: "nik_debitur",     label: "NIK Debitur", type: "text", required: true, validate: "nik" },
          { id: "alamat_debitur",  label: "Alamat Debitur", type: "textarea", required: true },
        ]
      },
      {
        title: "Jumlah & Ketentuan Pinjaman",
        fields: [
          { id: "jumlah_pinjaman", label: "Jumlah Pinjaman (Rp)", type: "text", required: true, validate: "rupiah", placeholder: "Rp 10.000.000" },
          { id: "bunga",           label: "Bunga per Bulan (%, isi 0 jika tanpa bunga)", type: "text", required: true, placeholder: "0 atau 2" },
          { id: "jangka_waktu",    label: "Jangka Waktu Pelunasan", type: "text", required: true, placeholder: "6 bulan / 1 tahun" },
          { id: "tanggal_jatuh",   label: "Tanggal Jatuh Tempo", type: "date", required: true, validate: "date" },
          { id: "cara_bayar",      label: "Cara Pembayaran", type: "text", required: true, placeholder: "Transfer bank / tunai" },
        ]
      },
      {
        title: "Tanda Tangan & Saksi",
        fields: [
          { id: "nama_saksi",  label: "Nama Saksi (opsional)", type: "text", required: false },
          { id: "tempat_ttd",  label: "Tempat Penandatanganan", type: "text", required: true },
          { id: "tanggal_ttd", label: "Tanggal Penandatanganan", type: "date", required: true, validate: "date" },
        ]
      }
    ],
    template: (d) => `
<div class="doc-title">SURAT PERJANJIAN UTANG PIUTANG</div>
<div class="doc-subtitle">Nomor: PUP-${formatDate(d.tanggal_ttd, "num") || "____"}</div>
<div class="doc-divider"></div>
<div class="doc-section">
  <p>Perjanjian ini dibuat dan ditandatangani di <strong>${v(d.tempat_ttd)}</strong>, pada tanggal <strong>${formatDate(d.tanggal_ttd)}</strong>, oleh dan antara:</p>
</div>
<div class="doc-parties">
  <table>
    <tr><td style="width:140px">Nama</td><td>: <strong>${v(d.nama_kreditur)}</strong></td></tr>
    <tr><td>NIK</td><td>: ${v(d.nik_kreditur)}</td></tr>
    <tr><td>Alamat</td><td>: ${v(d.alamat_kreditur)}</td></tr>
  </table>
  <p style="margin:8px 0">Selanjutnya disebut <strong>PIHAK PERTAMA (Kreditur/Pemberi Pinjaman)</strong>.</p>
  <table>
    <tr><td style="width:140px">Nama</td><td>: <strong>${v(d.nama_debitur)}</strong></td></tr>
    <tr><td>NIK</td><td>: ${v(d.nik_debitur)}</td></tr>
    <tr><td>Alamat</td><td>: ${v(d.alamat_debitur)}</td></tr>
  </table>
  <p style="margin:8px 0">Selanjutnya disebut <strong>PIHAK KEDUA (Debitur/Penerima Pinjaman)</strong>.</p>
  <p>Para Pihak telah sepakat untuk membuat Perjanjian Utang Piutang dengan ketentuan sebagai berikut:</p>
</div>
<div class="doc-pasal">PASAL 1 — JUMLAH PINJAMAN</div>
<div class="doc-section">
  <p>PIHAK PERTAMA memberikan pinjaman kepada PIHAK KEDUA sejumlah <strong>${v(d.jumlah_pinjaman)}</strong> (terbilang: ${terbilang(d.jumlah_pinjaman)}).</p>
  <p style="margin-top:6px">PIHAK KEDUA mengakui telah menerima jumlah tersebut secara penuh dari PIHAK PERTAMA.</p>
</div>
<div class="doc-pasal">PASAL 2 — JANGKA WAKTU & JATUH TEMPO</div>
<div class="doc-section">
  <p>Pinjaman ini wajib dilunasi dalam jangka waktu <strong>${v(d.jangka_waktu)}</strong>, paling lambat tanggal <strong>${formatDate(d.tanggal_jatuh)}</strong>.</p>
</div>
<div class="doc-pasal">PASAL 3 — BUNGA</div>
<div class="doc-section">
  ${parseFloat(d.bunga) > 0
    ? `<p>Para Pihak sepakat atas bunga pinjaman sebesar <strong>${v(d.bunga)}% per bulan</strong> dari pokok pinjaman.</p>`
    : `<p>Pinjaman ini diberikan <strong>tanpa bunga</strong> (bunga 0%) sebagai bentuk itikad baik antara Para Pihak.</p>`
  }
</div>
<div class="doc-pasal">PASAL 4 — CARA PEMBAYARAN</div>
<div class="doc-section">
  <p>Pelunasan pinjaman dilakukan melalui: <strong>${v(d.cara_bayar)}</strong>.</p>
  <p style="margin-top:6px">Bukti pembayaran yang sah adalah bukti transfer atau kwitansi yang ditandatangani oleh PIHAK PERTAMA.</p>
</div>
<div class="doc-pasal">PASAL 5 — WANPRESTASI</div>
<div class="doc-section">
  <p>Apabila PIHAK KEDUA tidak melunasi pinjaman pada tanggal jatuh tempo, PIHAK KEDUA dinyatakan wanprestasi dan PIHAK PERTAMA berhak menagih seluruh kewajiban beserta denda keterlambatan sesuai kesepakatan, serta menempuh jalur hukum yang berlaku.</p>
</div>
<div class="doc-pasal">PASAL 6 — PENYELESAIAN SENGKETA</div>
<div class="doc-section">
  <p>Setiap perselisihan diselesaikan secara musyawarah. Apabila tidak tercapai mufakat, Para Pihak memilih domisili hukum di Pengadilan Negeri setempat.</p>
</div>
<br/>
<table style="width:100%;font-size:12px">
  <tr>
    <td style="width:33%;text-align:center"><p>PIHAK PERTAMA (Kreditur),</p><br/><br/><br/><p><strong>( ${v(d.nama_kreditur)} )</strong></p></td>
    <td style="width:33%;text-align:center"><p>PIHAK KEDUA (Debitur),</p><br/><br/><br/><p><strong>( ${v(d.nama_debitur)} )</strong></p></td>
    ${d.nama_saksi ? `<td style="text-align:center"><p>Saksi,</p><br/><br/><br/><p><strong>( ${d.nama_saksi} )</strong></p></td>` : "<td></td>"}
  </tr>
</table>
`
  }
];

/* ============================================================
   2. TEMPLATE HELPER FUNCTIONS
   ============================================================ */

/**
 * Wraps a value: if empty, returns a styled placeholder span.
 * @param {string} val - field value
 * @param {string} [placeholder] - fallback label
 */
function v(val, placeholder = "___________") {
  if (!val || val.trim() === "") {
    return `<span class="doc-placeholder">${placeholder}</span>`;
  }
  return `<span class="filled">${val}</span>`;
}

/**
 * Formats ISO date string to Indonesian locale date.
 * mode "num" returns YYYYMMDD for document numbers.
 */
function formatDate(isoDate, mode = "long") {
  if (!isoDate) return "";
  const months = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const d = new Date(isoDate + "T00:00:00");
  if (isNaN(d)) return isoDate;
  if (mode === "num") return `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}`;
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

/**
 * Rough terbilang (number to words in Indonesian) for loan amounts.
 * Handles up to billions.
 */
function terbilang(rupiah) {
  if (!rupiah) return "___";
  const clean = parseInt(rupiah.replace(/[^0-9]/g, ""), 10);
  if (isNaN(clean) || clean === 0) return "nol rupiah";
  const satuan = ["","satu","dua","tiga","empat","lima","enam","tujuh","delapan","sembilan","sepuluh","sebelas"];
  function spell(n) {
    if (n < 12) return satuan[n];
    if (n < 20) return satuan[n - 10] + " belas";
    if (n < 100) return satuan[Math.floor(n/10)] + " puluh" + (n%10 ? " " + satuan[n%10] : "");
    if (n < 200) return "seratus" + (n%100 ? " " + spell(n%100) : "");
    if (n < 1000) return satuan[Math.floor(n/100)] + " ratus" + (n%100 ? " " + spell(n%100) : "");
    if (n < 2000) return "seribu" + (n%1000 ? " " + spell(n%1000) : "");
    if (n < 1000000) return spell(Math.floor(n/1000)) + " ribu" + (n%1000 ? " " + spell(n%1000) : "");
    if (n < 1000000000) return spell(Math.floor(n/1000000)) + " juta" + (n%1000000 ? " " + spell(n%1000000) : "");
    return spell(Math.floor(n/1000000000)) + " miliar" + (n%1000000000 ? " " + spell(n%1000000000) : "");
  }
  return spell(clean) + " rupiah";
}

/* ============================================================
   3. FAQ DATA
   ============================================================ */
const FAQS = [
  { q: "Apakah dokumen yang dihasilkan sah secara hukum?", a: "Dokumen yang dihasilkan SuratKu adalah draf umum yang mengikuti format standar. Untuk kekuatan hukum penuh, terutama dokumen yang memerlukan legalisasi, disarankan untuk dikonsultasikan dan ditandatangani di hadapan notaris atau advokat." },
  { q: "Apakah data saya aman?", a: "Seluruh data Anda hanya disimpan di perangkat Anda sendiri (localStorage browser) dan tidak pernah dikirim ke server manapun. SuratKu tidak menyimpan data pribadi Anda." },
  { q: "Bisakah saya menyimpan progres pengisian?", a: "Ya. SuratKu secara otomatis menyimpan isian Anda di localStorage browser. Jika Anda menutup dan membuka kembali halaman, isian sebelumnya akan dipulihkan." },
  { q: "Bagaimana cara menyimpan dokumen sebagai PDF?", a: "Klik tombol 'Cetak / PDF' pada panel pratinjau, kemudian pilih 'Save as PDF' (atau 'Simpan sebagai PDF') pada dialog cetak browser Anda." },
  { q: "Apakah bisa digunakan di ponsel?", a: "Ya. SuratKu dirancang responsif dan dapat digunakan di perangkat mobile. Disarankan menggunakan browser modern seperti Chrome atau Safari." },
  { q: "Apakah diperlukan akun atau registrasi?", a: "Tidak. SuratKu dapat digunakan langsung tanpa registrasi dan sepenuhnya gratis." },
];

/* ============================================================
   4. STATE
   ============================================================ */
let currentDocId   = null;   // ID dokumen yang sedang dibuat
let currentStepIdx = 0;      // Indeks step wizard yang aktif
let formData       = {};     // Objek data isian form

/* ============================================================
   5. INITIALIZATION
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  renderDocCards();
  renderFAQ();
  initNavbar();
  initMobileMenu();
  initActionButtons();
});

/* ============================================================
   6. RENDER DOCUMENT CARDS
   ============================================================ */
const COLOR_MAP = {
  blue:   { bg: "bg-blue-50",   icon: "text-blue-600",   badge: "bg-blue-100 text-blue-700",   border: "border-blue-100"   },
  green:  { bg: "bg-green-50",  icon: "text-green-600",  badge: "bg-green-100 text-green-700",  border: "border-green-100"  },
  purple: { bg: "bg-purple-50", icon: "text-purple-600", badge: "bg-purple-100 text-purple-700",border: "border-purple-100" },
  orange: { bg: "bg-orange-50", icon: "text-orange-600", badge: "bg-orange-100 text-orange-700",border: "border-orange-100" },
  red:    { bg: "bg-red-50",    icon: "text-red-600",    badge: "bg-red-100 text-red-700",      border: "border-red-100"    },
};

function renderDocCards() {
  const container = document.getElementById("doc-cards");
  container.innerHTML = DOCUMENTS.map(doc => {
    const c = COLOR_MAP[doc.color] || COLOR_MAP.blue;
    return `
      <button
        class="doc-card text-left bg-white rounded-2xl border ${c.border} p-6 shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        onclick="startWizard('${doc.id}')"
        aria-label="Buat ${doc.title}"
      >
        <div class="w-16 h-16 ${c.bg} ${c.icon} rounded-xl flex items-center justify-center mb-4">
          ${doc.icon}
        </div>
        <h3 class="font-bold text-navy text-lg mb-2">${doc.title}</h3>
        <p class="text-gray-500 text-sm leading-relaxed mb-4">${doc.description}</p>
        <span class="inline-flex items-center gap-1.5 text-xs font-semibold ${c.badge} px-3 py-1 rounded-full">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
          Buat Sekarang
        </span>
      </button>
    `;
  }).join("");
}

/* ============================================================
   7. WIZARD
   ============================================================ */

/** Start the wizard for a specific document type */
function startWizard(docId) {
  currentDocId   = docId;
  currentStepIdx = 0;

  const doc = DOCUMENTS.find(d => d.id === docId);
  if (!doc) return;

  // Load saved progress from localStorage
  const saved = localStorage.getItem(`suratku_${docId}`);
  formData = saved ? JSON.parse(saved) : {};

  // Update heading
  document.getElementById("wizard-title").textContent = doc.title;

  // Build step indicators
  renderStepIndicators(doc);

  // Build form steps
  renderFormSteps(doc);

  // Show wizard section, hide doc picker
  document.getElementById("wizard-section").classList.remove("hidden");
  document.getElementById("wizard-section").scrollIntoView({ behavior: "smooth" });

  // Show first step
  goToStep(0, doc);
}

/** Render the step progress dots */
function renderStepIndicators(doc) {
  const container = document.getElementById("step-indicators");
  let html = "";
  doc.steps.forEach((step, i) => {
    html += `<div class="step-indicator" id="si-wrap-${i}">
      <div class="step-dot pending" id="si-dot-${i}" title="${step.title}">${i + 1}</div>
      ${i < doc.steps.length - 1 ? `<div class="step-line" id="si-line-${i}"></div>` : ""}
    </div>`;
  });
  container.innerHTML = html;
}

/** Render all step form HTML (all hidden initially) */
function renderFormSteps(doc) {
  const container = document.getElementById("form-steps");
  container.innerHTML = doc.steps.map((step, stepIdx) => {
    const fieldsHtml = step.fields.map(field => buildField(field, stepIdx)).join("");
    return `
      <div id="step-${stepIdx}" class="wizard-step ${stepIdx === 0 ? "" : "hidden"}">
        <h3 class="font-bold text-navy text-lg mb-5">${step.title}</h3>
        ${fieldsHtml}
      </div>
    `;
  }).join("");

  // After rendering, populate saved values
  populateSavedValues(doc);

  // Attach live listeners for preview
  attachInputListeners(doc);
}

/** Build HTML for a single form field */
function buildField(field, stepIdx) {
  const req = field.required ? `<span class="form-required ml-1">*</span>` : "";
  const baseClasses = "form-input";
  let inputHtml = "";

  if (field.type === "textarea") {
    inputHtml = `<textarea id="field-${field.id}" name="${field.id}" rows="3"
      class="${baseClasses}" ${field.required ? "required" : ""}
      placeholder="${field.placeholder || ""}"
      aria-describedby="err-${field.id}"></textarea>`;
  } else {
    inputHtml = `<input type="${field.type === "date" ? "date" : "text"}"
      id="field-${field.id}" name="${field.id}"
      class="${baseClasses}" ${field.required ? "required" : ""}
      placeholder="${field.placeholder || ""}"
      aria-describedby="err-${field.id}"
      ${field.type === "date" ? 'min="1900-01-01"' : ""} />`;
  }

  return `
    <div class="mb-5">
      <label class="form-label" for="field-${field.id}">${field.label}${req}</label>
      ${inputHtml}
      <p class="form-error-msg" id="err-${field.id}" role="alert"></p>
    </div>
  `;
}

/** Populate saved form values into rendered fields */
function populateSavedValues(doc) {
  doc.steps.forEach(step => {
    step.fields.forEach(field => {
      const el = document.getElementById(`field-${field.id}`);
      if (el && formData[field.id] !== undefined) {
        el.value = formData[field.id];
      }
    });
  });
}

/** Attach input event listeners for live preview and auto-save */
function attachInputListeners(doc) {
  doc.steps.forEach(step => {
    step.fields.forEach(field => {
      const el = document.getElementById(`field-${field.id}`);
      if (!el) return;

      // Auto-format rupiah
      if (field.validate === "rupiah") {
        el.addEventListener("input", () => {
          el.value = formatRupiah(el.value);
          syncAndPreview(doc);
        });
      } else {
        el.addEventListener("input", () => syncAndPreview(doc));
        el.addEventListener("change", () => syncAndPreview(doc));
      }
    });
  });
}

/** Collect form values, save to localStorage, update preview */
function syncAndPreview(doc) {
  doc.steps.forEach(step => {
    step.fields.forEach(field => {
      const el = document.getElementById(`field-${field.id}`);
      if (el) formData[field.id] = el.value;
    });
  });
  // Persist to localStorage
  localStorage.setItem(`suratku_${doc.id}`, JSON.stringify(formData));
  // Update preview
  updatePreview(doc);
}

/** Render the document template into the preview panel */
function updatePreview(doc) {
  const preview = document.getElementById("document-preview");
  preview.innerHTML = doc.template(formData);
}

/** Navigate wizard to a specific step */
function goToStep(newIdx, doc) {
  const steps  = doc.steps;
  const total  = steps.length;

  // Hide all step panels
  for (let i = 0; i < total; i++) {
    const el = document.getElementById(`step-${i}`);
    if (el) el.classList.add("hidden");
    // Update dot states
    const dot  = document.getElementById(`si-dot-${i}`);
    const line = document.getElementById(`si-line-${i}`);
    if (dot) {
      dot.className = `step-dot ${i < newIdx ? "done" : i === newIdx ? "active" : "pending"}`;
      if (i < newIdx) dot.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
      else dot.innerHTML = i + 1;
    }
    if (line) line.className = `step-line ${i < newIdx ? "done" : ""}`;
  }

  // Show current step
  currentStepIdx = newIdx;
  const stepEl = document.getElementById(`step-${newIdx}`);
  if (stepEl) stepEl.classList.remove("hidden");

  // Update progress bar
  const pct = total > 1 ? Math.round((newIdx / (total - 1)) * 100) : 100;
  document.getElementById("progress-bar").style.width = pct + "%";

  // Show/hide Prev, Next, Finish buttons
  const btnPrev   = document.getElementById("btn-prev");
  const btnNext   = document.getElementById("btn-next");
  const btnFinish = document.getElementById("btn-finish");

  btnPrev.classList.toggle("hidden", newIdx === 0);
  btnPrev.style.display = newIdx === 0 ? "none" : "inline-flex";

  if (newIdx === total - 1) {
    btnNext.classList.add("hidden");
    btnNext.style.display = "none";
    btnFinish.classList.remove("hidden");
    btnFinish.style.display = "inline-flex";
  } else {
    btnNext.classList.remove("hidden");
    btnNext.style.display = "inline-flex";
    btnFinish.classList.add("hidden");
    btnFinish.style.display = "none";
  }

  // Update preview
  syncAndPreview(doc);
}

/* ============================================================
   8. VALIDATION
   ============================================================ */

/**
 * Validate all required fields in a step.
 * Returns true if valid, false otherwise (shows error messages).
 */
function validateStep(stepDef) {
  let valid = true;

  stepDef.fields.forEach(field => {
    const el  = document.getElementById(`field-${field.id}`);
    const err = document.getElementById(`err-${field.id}`);
    if (!el || !err) return;

    // Clear previous error
    el.classList.remove("error");
    err.textContent = "";
    err.classList.remove("visible");

    const val = el.value.trim();

    // Required check
    if (field.required && val === "") {
      setFieldError(el, err, "Kolom ini wajib diisi.");
      valid = false;
      return;
    }

    if (!val) return; // Optional and empty → skip further validation

    // NIK validation: exactly 16 digits
    if (field.validate === "nik" && !/^\d{16}$/.test(val)) {
      setFieldError(el, err, "NIK harus terdiri dari 16 angka.");
      valid = false;
      return;
    }

    // Date validation
    if (field.validate === "date") {
      const d = new Date(val);
      if (isNaN(d.getTime())) {
        setFieldError(el, err, "Format tanggal tidak valid.");
        valid = false;
        return;
      }
    }

    // Rupiah validation: must start with Rp and contain numbers
    if (field.validate === "rupiah" && !/^Rp\s?[\d.,]+$/.test(val)) {
      setFieldError(el, err, "Masukkan nominal dalam format Rupiah (contoh: Rp 10.000.000).");
      valid = false;
      return;
    }
  });

  return valid;
}

function setFieldError(el, errEl, msg) {
  el.classList.add("error");
  errEl.textContent = msg;
  errEl.classList.add("visible");
  el.focus();
}

/* ============================================================
   9. RUPIAH FORMATTER
   ============================================================ */
function formatRupiah(val) {
  if (!val) return "";
  // Strip everything but digits
  const digits = val.replace(/[^0-9]/g, "");
  if (!digits) return "";
  const formatted = parseInt(digits, 10).toLocaleString("id-ID");
  return "Rp " + formatted;
}

/* ============================================================
   10. NAV & MENU
   ============================================================ */
function initNavbar() {
  // Navbar shrink on scroll
  window.addEventListener("scroll", () => {
    const nav = document.getElementById("navbar");
    if (window.scrollY > 10) nav.classList.add("shadow-xl");
    else nav.classList.remove("shadow-xl");
  }, { passive: true });
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu   = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    menu.classList.toggle("hidden");
  });

  // Close on link click
  menu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => menu.classList.add("hidden"));
  });
}

/* ============================================================
   11. ACTION BUTTONS (Back, Prev, Next, Finish, Copy, Print)
   ============================================================ */
function initActionButtons() {
  // Back to doc selection
  document.getElementById("btn-back-to-docs").addEventListener("click", () => {
    document.getElementById("wizard-section").classList.add("hidden");
    document.getElementById("dokumen").scrollIntoView({ behavior: "smooth" });
    currentDocId = null;
    formData     = {};
  });

  // Previous step
  document.getElementById("btn-prev").addEventListener("click", () => {
    if (currentStepIdx > 0) {
      const doc = DOCUMENTS.find(d => d.id === currentDocId);
      goToStep(currentStepIdx - 1, doc);
    }
  });

  // Next step
  document.getElementById("btn-next").addEventListener("click", () => {
    const doc  = DOCUMENTS.find(d => d.id === currentDocId);
    const step = doc.steps[currentStepIdx];
    if (!validateStep(step)) return;
    goToStep(currentStepIdx + 1, doc);
  });

  // Finish
  document.getElementById("btn-finish").addEventListener("click", () => {
    const doc  = DOCUMENTS.find(d => d.id === currentDocId);
    const step = doc.steps[currentStepIdx];
    if (!validateStep(step)) return;
    syncAndPreview(doc);
    showToast("Dokumen selesai! Silakan cetak atau salin.", "success");
    // Scroll to preview
    document.getElementById("preview-container").scrollIntoView({ behavior: "smooth" });
  });

  // Copy text
  document.getElementById("btn-copy").addEventListener("click", () => {
    const preview = document.getElementById("document-preview");
    const text    = preview.innerText || preview.textContent;
    navigator.clipboard.writeText(text).then(() => {
      showToast("Teks dokumen berhasil disalin!", "success");
    }).catch(() => {
      // Fallback for older browsers
      const range = document.createRange();
      range.selectNode(preview);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      try { document.execCommand("copy"); showToast("Teks berhasil disalin!", "success"); }
      catch (e) { showToast("Gagal menyalin teks.", "error"); }
      window.getSelection().removeAllRanges();
    });
  });

  // Print / Save PDF
  document.getElementById("btn-print").addEventListener("click", () => {
    window.print();
  });
}

/* ============================================================
   12. TOAST NOTIFICATION
   ============================================================ */
function showToast(msg, type = "success") {
  const toast   = document.getElementById("toast");
  const toastMsg = document.getElementById("toast-msg");
  const toastIcon = document.getElementById("toast-icon");

  toastMsg.textContent = msg;

  if (type === "error") {
    toastIcon.setAttribute("stroke", "#f87171");
    toastIcon.innerHTML = `<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>`;
  } else {
    toastIcon.setAttribute("stroke", "#4ade80");
    toastIcon.innerHTML = `<polyline points="20 6 9 17 4 12"/>`;
  }

  toast.classList.remove("hidden");
  toast.classList.add("toast-visible");

  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.classList.add("hidden");
    toast.classList.remove("toast-visible");
  }, 3000);
}

/* ============================================================
   13. FAQ ACCORDION
   ============================================================ */
function renderFAQ() {
  const container = document.getElementById("faq-list");
  container.innerHTML = FAQS.map((faq, i) => `
    <div class="faq-item border border-gray-200 bg-white">
      <button
        class="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-navy text-sm hover:bg-gray-50 transition-colors"
        onclick="toggleFAQ(${i})"
        aria-expanded="false"
        aria-controls="faq-answer-${i}"
        id="faq-btn-${i}"
      >
        <span>${faq.q}</span>
        <svg id="faq-icon-${i}" class="shrink-0 transition-transform duration-300" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      <div id="faq-answer-${i}" class="faq-answer" role="region" aria-labelledby="faq-btn-${i}">
        <p class="px-5 pb-4 text-sm text-gray-600 leading-relaxed">${faq.a}</p>
      </div>
    </div>
  `).join("");
}

/** Toggle FAQ open/close */
function toggleFAQ(idx) {
  const answer = document.getElementById(`faq-answer-${idx}`);
  const icon   = document.getElementById(`faq-icon-${idx}`);
  const btn    = document.getElementById(`faq-btn-${idx}`);
  const isOpen = answer.classList.contains("open");

  // Close all first
  FAQS.forEach((_, i) => {
    const a = document.getElementById(`faq-answer-${i}`);
    const ic = document.getElementById(`faq-icon-${i}`);
    const b  = document.getElementById(`faq-btn-${i}`);
    if (a) a.classList.remove("open");
    if (ic) ic.style.transform = "rotate(0deg)";
    if (b) b.setAttribute("aria-expanded", "false");
  });

  if (!isOpen) {
    answer.classList.add("open");
    icon.style.transform = "rotate(180deg)";
    btn.setAttribute("aria-expanded", "true");
  }
}


/* ============================================================
   14. ASISTEN DARURAT — Chat System
   Rule-based NLP: keyword matching with weighted scoring.
   No external API — runs fully offline in the browser.
   ============================================================ */

/* ------------------------------------------------------------
   14a. KNOWLEDGE BASE
   Each entry has:
     - tags: lowercase keywords to match against user input
     - weight: relevance score per tag match
     - reply: HTML string sent as bot response
   ------------------------------------------------------------ */
const CHAT_KB = [

  /* ---- Greetings ---- */
  {
    tags: ["halo","hai","hi","hello","selamat","pagi","siang","sore","malam","hei"],
    weight: 1,
    reply: `Halo! 👋 Selamat datang di <strong>Asisten SuratKu</strong>. Saya siap membantu Anda seputar dokumen hukum, cara penggunaan aplikasi, dan pertanyaan umum lainnya.<br/><br/>Silakan tanyakan apa saja!`
  },

  /* ---- Surat Kuasa ---- */
  {
    tags: ["surat kuasa","kuasa","kuasa hukum","pemberi kuasa","penerima kuasa","kuasakan","mewakilkan","wakil"],
    weight: 3,
    reply: `<strong>Surat Kuasa</strong> adalah dokumen hukum yang memberikan wewenang kepada seseorang (<em>penerima kuasa</em>) untuk bertindak atas nama orang lain (<em>pemberi kuasa</em>) dalam urusan tertentu.<br/><br/><strong>Kapan dibutuhkan?</strong><ul><li>Mengurus dokumen di kantor pemerintahan</li><li>Mengambil barang atau uang</li><li>Mewakili di proses hukum atau administrasi</li><li>Mengurus sertifikat tanah, BPKB, dll</li></ul><br/>Untuk membuat Surat Kuasa, klik <a href="#dokumen">kartu Surat Kuasa</a> di halaman utama.`
  },

  /* ---- Perjanjian Sewa ---- */
  {
    tags: ["sewa","sewa menyewa","kontrak sewa","sewa rumah","sewa ruko","sewa tanah","sewa kost","sewakan","penyewa","pemilik"],
    weight: 3,
    reply: `<strong>Perjanjian Sewa-Menyewa</strong> mengatur hubungan antara pemilik (pihak pertama) dan penyewa (pihak kedua) atas suatu properti atau aset.<br/><br/><strong>Hal penting dalam perjanjian sewa:</strong><ul><li>Objek yang disewakan (alamat lengkap)</li><li>Jangka waktu sewa & tanggal mulai/akhir</li><li>Harga sewa dan cara pembayaran</li><li>Kewajiban perawatan dan perbaikan</li><li>Ketentuan perpanjangan</li></ul><br/>Template SuratKu sudah mencakup pasal-pasal standar tersebut.`
  },

  /* ---- Perjanjian Kerja Sama ---- */
  {
    tags: ["kerja sama","kerjasama","pks","mou","perjanjian bisnis","kolaborasi","partner","mitra","usaha bersama","bagi hasil"],
    weight: 3,
    reply: `<strong>Perjanjian Kerja Sama (PKS)</strong> mengatur hak dan kewajiban para pihak dalam suatu usaha bersama.<br/><br/><strong>Komponen utama:</strong><ul><li>Ruang lingkup kerja sama</li><li>Jangka waktu perjanjian</li><li>Pembagian keuntungan/hasil</li><li>Kewajiban masing-masing pihak</li><li>Mekanisme penyelesaian sengketa</li></ul><br/>Cocok untuk UMKM yang baru memulai kemitraan bisnis.`
  },

  /* ---- Surat Pernyataan ---- */
  {
    tags: ["surat pernyataan","pernyataan","pernyataan kesanggupan","pernyataan kepemilikan","menyatakan","bermaterai","materai"],
    weight: 3,
    reply: `<strong>Surat Pernyataan</strong> adalah pernyataan tertulis bermaterai mengenai suatu fakta atau kesanggupan yang dibuat oleh seseorang.<br/><br/><strong>Contoh penggunaan:</strong><ul><li>Pernyataan kepemilikan aset</li><li>Pernyataan kesanggupan membayar</li><li>Pernyataan tidak sedang terikat perjanjian lain</li><li>Pernyataan keaslian dokumen</li></ul><br/>⚠️ Untuk kekuatan hukum penuh, pastikan ditandatangani di atas <strong>materai Rp 10.000</strong>.`
  },

  /* ---- Utang Piutang ---- */
  {
    tags: ["utang","piutang","pinjam","pinjaman","hutang","kredit","debitur","kreditur","cicilan","pelunasan","jatuh tempo","bunga pinjaman"],
    weight: 3,
    reply: `<strong>Perjanjian Utang Piutang</strong> mengatur pinjam-meminjam uang secara resmi antara kreditur (pemberi) dan debitur (penerima).<br/><br/><strong>Yang diatur dalam dokumen ini:</strong><ul><li>Jumlah pinjaman (dalam huruf & angka)</li><li>Besaran bunga per bulan (bisa 0%)</li><li>Tanggal jatuh tempo pelunasan</li><li>Cara pembayaran (transfer/tunai)</li><li>Konsekuensi wanprestasi</li></ul><br/>Disarankan ditandatangani di hadapan saksi dan bermaterai.`
  },

  /* ---- Cara membuat dokumen ---- */
  {
    tags: ["cara buat","cara membuat","bagaimana cara","langkah","mulai","memulai","tutorial","panduan","petunjuk"],
    weight: 2,
    reply: `Cara membuat dokumen di SuratKu sangat mudah:<br/><ol style="padding-left:16px;margin-top:6px"><li>Klik <strong>"Pilih Jenis Dokumen"</strong> dan pilih dokumen yang sesuai</li><li>Isi formulir bertahap — pratinjau berubah langsung</li><li>Klik <strong>"Selesai & Lihat Dokumen"</strong></li><li>Gunakan tombol <strong>"Cetak / PDF"</strong> untuk menyimpan</li></ol><br/>Seluruh proses membutuhkan sekitar 3–5 menit.`
  },

  /* ---- Cetak / PDF ---- */
  {
    tags: ["cetak","pdf","download","unduh","simpan","save","print","ekspor"],
    weight: 2,
    reply: `Untuk menyimpan dokumen sebagai <strong>PDF</strong>:<br/><ol style="padding-left:16px;margin-top:6px"><li>Klik tombol <strong>"Cetak / PDF"</strong> di panel pratinjau</li><li>Pada dialog cetak browser, pilih <strong>Destination: Save as PDF</strong></li><li>Klik <strong>Save</strong></li></ol><br/>💡 Tips: Gunakan <em>Chrome</em> atau <em>Edge</em> untuk hasil PDF terbaik. Pastikan orientasi kertas <strong>Portrait</strong> dan ukuran <strong>A4</strong>.`
  },

  /* ---- Salin teks ---- */
  {
    tags: ["salin","copy","teks","copy paste","clipboard"],
    weight: 2,
    reply: `Untuk menyalin seluruh teks dokumen, klik tombol <strong>"Salin Teks"</strong> di atas panel pratinjau. Teks akan tersalin ke clipboard dan bisa langsung ditempel (Ctrl+V / Cmd+V) ke Word, Google Docs, atau aplikasi lain.`
  },

  /* ---- Keabsahan / Legalitas ---- */
  {
    tags: ["sah","legal","kekuatan hukum","berlaku","mengikat","valid","absah","keabsahan"],
    weight: 3,
    reply: `Dokumen yang dihasilkan SuratKu adalah <strong>draf umum</strong> berformat hukum standar Indonesia.<br/><br/><strong>Untuk kekuatan hukum yang lebih kuat:</strong><ul><li>Tanda tangani di atas <strong>materai Rp 10.000</strong></li><li>Pastikan semua pihak menandatangani</li><li>Untuk perjanjian besar, gunakan <strong>akta notaris</strong></li><li>Simpan salinan asli di tempat yang aman</li></ul><br/>⚠️ SuratKu tidak menggantikan jasa advokat atau notaris.`
  },

  /* ---- Notaris / Advokat ---- */
  {
    tags: ["notaris","advokat","pengacara","konsultasi hukum","legalisasi","otentik","akta notaris"],
    weight: 3,
    reply: `<strong>Kapan perlu notaris atau advokat?</strong><ul><li>Perjanjian melibatkan nilai besar (di atas Rp 50 juta)</li><li>Dokumen properti (AJB, balik nama)</li><li>Kontrak jangka panjang atau kompleks</li><li>Perjanjian perkawinan / waris</li><li>Butuh akta yang diakui di luar negeri</li></ul><br/>Untuk dokumen sederhana nilai kecil, draf dari SuratKu sudah mencukupi — terutama jika ditandatangani bermaterai.`
  },

  /* ---- Materai ---- */
  {
    tags: ["materai","meterai","bea materai","rp10000","10000","materai digital"],
    weight: 2,
    reply: `Sejak 1 Januari 2021, <strong>Bea Materai</strong> yang berlaku di Indonesia adalah <strong>Rp 10.000</strong> (tunggal) berdasarkan UU No. 10 Tahun 2020.<br/><br/>Materai ditempelkan pada dokumen dan ditandatangani sebagian di atas materai. Tersedia dalam bentuk fisik (di kantor pos/minimarket) maupun <strong>materai elektronik (e-Materai)</strong> yang bisa dibeli di portal resmi.`
  },

  /* ---- Privasi / Data ---- */
  {
    tags: ["data","privasi","aman","keamanan","server","tersimpan","bocor","rahasia","personal"],
    weight: 2,
    reply: `<strong>Data Anda 100% aman.</strong><br/><br/>SuratKu menyimpan isian formulir hanya di <strong>localStorage browser</strong> perangkat Anda — tidak ada data yang dikirim ke server manapun. Kami tidak memiliki database pengguna dan tidak melacak aktivitas Anda.<br/><br/>Untuk menghapus data tersimpan, cukup buka DevTools browser → Application → Local Storage → hapus entri <code>suratku_*</code>.`
  },

  /* ---- localStorage / Simpan progres ---- */
  {
    tags: ["simpan","progres","lanjut","localStorage","tersimpan","otomatis","hilang"],
    weight: 2,
    reply: `SuratKu <strong>secara otomatis menyimpan progres</strong> pengisian Anda di localStorage browser setiap kali Anda mengetik.<br/><br/>Jika Anda tutup dan buka kembali halaman, isian sebelumnya akan dipulihkan otomatis saat memilih jenis dokumen yang sama.<br/><br/>⚠️ Data akan hilang jika Anda menghapus data browser (<em>Clear Site Data</em>) atau membuka di browser/perangkat yang berbeda.`
  },

  /* ---- Gratis / Biaya ---- */
  {
    tags: ["gratis","biaya","bayar","harga","tarif","berbayar","free"],
    weight: 2,
    reply: `SuratKu sepenuhnya <strong>gratis</strong> tanpa biaya tersembunyi. Tidak ada registrasi, tidak ada langganan, tidak ada watermark pada dokumen. Gunakan sepuasnya! 🎉`
  },

  /* ---- Registrasi / Akun ---- */
  {
    tags: ["akun","daftar","register","login","masuk","sign up","sign in","registrasi"],
    weight: 2,
    reply: `SuratKu <strong>tidak memerlukan akun atau registrasi</strong>. Anda bisa langsung menggunakan semua fitur tanpa perlu mendaftar. Cukup buka halaman, pilih dokumen, dan mulai mengisi.`
  },

  /* ---- Mobile / HP ---- */
  {
    tags: ["hp","ponsel","mobile","android","ios","iphone","smartphone","tablet","layar kecil"],
    weight: 2,
    reply: `SuratKu dirancang <strong>mobile-first</strong> dan responsif — berfungsi baik di HP, tablet, maupun desktop.<br/><br/>💡 Tips mobile: Gunakan <strong>Chrome untuk Android</strong> atau <strong>Safari untuk iOS</strong>. Untuk menyimpan PDF di HP, pilih <em>"Share → Save to Files"</em> (iOS) atau <em>"Print → Save as PDF"</em> (Android Chrome).`
  },

  /* ---- Pasal / Klausul ---- */
  {
    tags: ["pasal","klausul","ketentuan","template","format","bahasa hukum","isi dokumen","redaksi"],
    weight: 2,
    reply: `Semua template SuratKu ditulis dalam <strong>bahasa hukum Indonesia yang baku</strong> mengikuti format standar dokumen perdata.<br/><br/>Setiap dokumen dilengkapi pasal-pasal lazim seperti:<ul><li>Identitas para pihak</li><li>Objek / pokok perjanjian</li><li>Hak dan kewajiban</li><li>Jangka waktu</li><li>Penyelesaian sengketa</li><li>Ketentuan penutup</li></ul>Anda bebas memodifikasi hasil dokumen setelah disalin atau dicetak.`
  },

  /* ---- Wanprestasi / Sengketa ---- */
  {
    tags: ["wanprestasi","sengketa","pengadilan","perselisihan","ingkar janji","gugat","somasi","pelanggaran"],
    weight: 2,
    reply: `Jika terjadi <strong>wanprestasi</strong> (ingkar janji), langkah umum yang bisa dilakukan:<ol style="padding-left:16px;margin-top:6px"><li>Kirimkan <strong>surat somasi</strong> (teguran tertulis) kepada pihak yang melanggar</li><li>Lakukan negosiasi atau mediasi</li><li>Jika gagal, bawa ke <strong>Pengadilan Negeri</strong> yang berwenang</li></ol><br/>Perjanjian tertulis bermaterai menjadi bukti kuat di pengadilan. Konsultasikan dengan advokat untuk kasus yang kompleks.`
  },

  /* ---- Saksi ---- */
  {
    tags: ["saksi","dua saksi","tanda tangan saksi","penanda tangan"],
    weight: 2,
    reply: `<strong>Saksi</strong> dalam perjanjian berfungsi memperkuat keabsahan dokumen.<br/><br/>Meskipun tidak selalu wajib secara hukum, kehadiran saksi dianjurkan karena:<ul><li>Membuktikan bahwa penandatanganan dilakukan secara sukarela</li><li>Dapat menjadi pemberi keterangan di pengadilan</li><li>Memperkuat posisi hukum para pihak</li></ul>Saksi sebaiknya adalah orang <strong>dewasa, cakap hukum, dan tidak berkepentingan</strong> langsung dalam perjanjian.`
  },

  /* ---- UMKM ---- */
  {
    tags: ["umkm","usaha kecil","usaha mikro","bisnis kecil","wirausaha","pedagang","toko","warung"],
    weight: 2,
    reply: `SuratKu sangat cocok untuk <strong>pelaku UMKM</strong>! Dokumen yang sering dibutuhkan UMKM:<ul><li>📋 <strong>Perjanjian Kerja Sama</strong> — untuk mitra/supplier</li><li>🏠 <strong>Sewa-Menyewa</strong> — untuk menyewa tempat usaha</li><li>💰 <strong>Utang Piutang</strong> — untuk modal pinjaman</li><li>📝 <strong>Surat Kuasa</strong> — jika diwakilkan</li></ul><br/>Semua tersedia gratis di SuratKu.`
  },

  /* ---- Dokumen apa saja ---- */
  {
    tags: ["dokumen apa","jenis dokumen","tersedia","pilihan","ada apa","daftar"],
    weight: 2,
    reply: `SuratKu menyediakan <strong>5 jenis dokumen hukum</strong>:<ol style="padding-left:16px;margin-top:6px"><li>📜 <strong>Surat Kuasa</strong></li><li>🏠 <strong>Perjanjian Sewa-Menyewa</strong></li><li>🤝 <strong>Perjanjian Kerja Sama</strong></li><li>📄 <strong>Surat Pernyataan</strong></li><li>💰 <strong>Perjanjian Utang Piutang</strong></li></ol><br/>Semua dapat diisi dan dicetak secara gratis.`
  },

  /* ---- Error / Bug / Masalah teknis ---- */
  {
    tags: ["error","bug","masalah","tidak bisa","gagal","rusak","eror","tidak muncul","tidak jalan","loading"],
    weight: 2,
    reply: `Mohon maaf atas ketidaknyamanannya. Beberapa langkah untuk mengatasi masalah teknis:<ol style="padding-left:16px;margin-top:6px"><li><strong>Refresh</strong> halaman (Ctrl+R / Cmd+R)</li><li>Bersihkan cache browser (<em>Ctrl+Shift+Delete</em>)</li><li>Coba browser lain (Chrome, Firefox, Edge)</li><li>Pastikan koneksi internet aktif (untuk memuat Tailwind CSS)</li></ol><br/>Jika masalah berlanjut, hubungi kami di <strong>halo@suratku.id</strong>.`
  },

  /* ---- Terima kasih ---- */
  {
    tags: ["terima kasih","makasih","thanks","thank you","thx","mantap","bagus","keren","membantu"],
    weight: 1,
    reply: `Sama-sama! 😊 Senang bisa membantu. Jika ada pertanyaan lain, jangan ragu untuk bertanya ya. Semoga dokumen Anda segera selesai dan urusan hukum Anda berjalan lancar!`
  },

  /* ---- Selamat tinggal ---- */
  {
    tags: ["bye","selamat tinggal","dadah","sampai jumpa","ok terima kasih","sudah","cukup","tutup"],
    weight: 1,
    reply: `Baik, sampai jumpa! 👋 Jika sewaktu-waktu butuh bantuan lagi, Asisten SuratKu selalu siap. Sukses untuk urusan hukumnya!`
  },

  /* ---- Siapa kamu / bot ---- */
  {
    tags: ["siapa kamu","apa kamu","kamu siapa","ini siapa","bot","robot","ai","asisten","chatbot"],
    weight: 2,
    reply: `Saya adalah <strong>Asisten SuratKu</strong> — asisten virtual yang siap membantu Anda seputar dokumen hukum dan penggunaan aplikasi SuratKu. 🤖<br/><br/>Meskipun saya bukan pengacara sungguhan, saya bisa menjawab pertanyaan umum seputar jenis dokumen, cara penggunaan, dan tips hukum dasar.<br/><br/>Untuk pertanyaan hukum yang kompleks, disarankan berkonsultasi dengan <strong>advokat profesional</strong>.`
  },
];

/* Fallback replies when no match found */
const CHAT_FALLBACKS = [
  `Maaf, saya kurang memahami pertanyaan tersebut. Bisa coba tanyakan dengan kata kunci yang berbeda? Contoh: <em>"cara buat surat kuasa"</em>, <em>"apakah dokumen sah"</em>, atau <em>"cara cetak PDF"</em>.`,
  `Hmm, pertanyaan ini agak di luar pengetahuan saya saat ini. Coba tanyakan hal seperti: jenis dokumen, cara penggunaan, keabsahan dokumen, atau privasi data. Saya siap membantu! 😊`,
  `Pertanyaan yang bagus! Namun saya belum memiliki jawaban spesifik untuk itu. Untuk pertanyaan hukum yang kompleks, saran saya konsultasikan langsung dengan <strong>advokat</strong>. Ada yang lain yang bisa saya bantu?`,
];

/* ------------------------------------------------------------
   14b. NLP SCORING ENGINE
   ------------------------------------------------------------ */

/**
 * Find the best matching KB entry for a user message.
 * Returns the reply string or a fallback.
 * @param {string} userText
 * @returns {string} HTML reply
 */
function chatMatchReply(userText) {
  const normalised = userText.toLowerCase()
    .replace(/[^\w\s]/g, " ")   // strip punctuation
    .replace(/\s+/g, " ")
    .trim();

  let bestScore  = 0;
  let bestEntry  = null;

  CHAT_KB.forEach(entry => {
    let score = 0;
    entry.tags.forEach(tag => {
      if (normalised.includes(tag)) {
        score += entry.weight * (tag.length > 5 ? 2 : 1); // longer tag = higher confidence
      }
    });
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  });

  if (bestScore >= 2 && bestEntry) return bestEntry.reply;
  if (bestScore >= 1 && bestEntry) return bestEntry.reply;

  // Return a random fallback
  return CHAT_FALLBACKS[Math.floor(Math.random() * CHAT_FALLBACKS.length)];
}

/* ------------------------------------------------------------
   14c. CHAT STATE & DOM HELPERS
   ------------------------------------------------------------ */
let chatOpen      = false;
let chatHistory   = [];   // { role: "bot"|"user", text: string }
const CHAT_LS_KEY = "suratku_chat_history";

/** Load chat history from localStorage */
function chatLoadHistory() {
  try {
    const saved = localStorage.getItem(CHAT_LS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch { return []; }
}

/** Save chat history to localStorage */
function chatSaveHistory() {
  localStorage.setItem(CHAT_LS_KEY, JSON.stringify(chatHistory.slice(-40))); // keep last 40
}

/** Current time as HH:MM */
function chatTime() {
  return new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}

/** Append a message bubble to the messages container */
function chatAppendMessage(role, htmlText, timestamp) {
  const container = document.getElementById("chat-messages");
  const ts = timestamp || chatTime();
  const isBot = role === "bot";

  const row = document.createElement("div");
  row.className = `chat-row ${isBot ? "chat-row-bot" : "chat-row-user"}`;

  row.innerHTML = `
    <div class="chat-bubble ${isBot ? "chat-bubble-bot" : "chat-bubble-user"}">${htmlText}</div>
    <span class="chat-ts">${ts}</span>
  `;
  container.appendChild(row);
  container.scrollTop = container.scrollHeight;
}

/** Show the animated typing indicator */
function chatShowTyping() {
  const container = document.getElementById("chat-messages");
  let typingRow = document.getElementById("chat-typing-row");
  if (!typingRow) {
    typingRow = document.createElement("div");
    typingRow.id = "chat-typing-row";
    typingRow.className = "chat-row chat-row-bot";
    typingRow.innerHTML = `
      <div class="chat-bubble chat-bubble-bot flex items-center gap-1.5" style="padding:10px 14px">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>`;
    container.appendChild(typingRow);
  }
  typingRow.classList.add("visible");
  container.scrollTop = container.scrollHeight;
}

/** Hide the typing indicator */
function chatHideTyping() {
  const typingRow = document.getElementById("chat-typing-row");
  if (typingRow) typingRow.classList.remove("visible");
}

/** Render all messages in chatHistory (used on reopen/restore) */
function chatRenderHistory() {
  const container = document.getElementById("chat-messages");
  container.innerHTML = "";
  chatHistory.forEach(msg => chatAppendMessage(msg.role, msg.text, msg.ts));
}

/* ------------------------------------------------------------
   14d. SEND MESSAGE FLOW
   ------------------------------------------------------------ */
function chatSendMessage(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  // Clear input
  document.getElementById("chat-input").value = "";

  // Hide suggestions bar after first user message
  document.getElementById("chat-suggestions").style.display = "none";

  // Append user bubble
  const ts = chatTime();
  chatAppendMessage("user", escapeHtml(trimmed), ts);
  chatHistory.push({ role: "user", text: escapeHtml(trimmed), ts });
  chatSaveHistory();

  // Show typing indicator
  chatShowTyping();

  // Simulate thinking delay (400–900 ms)
  const delay = 400 + Math.floor(Math.random() * 500);
  setTimeout(() => {
    chatHideTyping();

    const reply = chatMatchReply(trimmed);
    const replyTs = chatTime();
    chatAppendMessage("bot", reply, replyTs);
    chatHistory.push({ role: "bot", text: reply, ts: replyTs });
    chatSaveHistory();
  }, delay);
}

/** Escape user text to prevent XSS in history re-renders */
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ------------------------------------------------------------
   14e. OPEN / CLOSE PANEL
   ------------------------------------------------------------ */
function chatToggle() {
  const panel   = document.getElementById("chat-panel");
  const iconOpen  = document.getElementById("chat-fab-icon-open");
  const iconClose = document.getElementById("chat-fab-icon-close");
  const badge   = document.getElementById("chat-badge");

  chatOpen = !chatOpen;

  if (chatOpen) {
    // Hide badge
    badge.classList.add("hidden-badge");

    // Show panel with animation
    panel.classList.remove("hidden");
    panel.style.display = "flex";
    panel.classList.remove("chat-close");
    panel.classList.add("chat-open");

    // Swap icons
    iconOpen.classList.add("hidden");
    iconClose.classList.remove("hidden");

    // Render history or welcome message
    if (chatHistory.length === 0) {
      chatAppendMessage("bot",
        `Halo! 👋 Saya <strong>Asisten SuratKu</strong>. Ada yang bisa saya bantu seputar dokumen hukum atau cara menggunakan aplikasi ini?`
      );
    } else {
      chatRenderHistory();
    }

    // Focus input
    setTimeout(() => document.getElementById("chat-input").focus(), 100);
  } else {
    // Close with animation
    panel.classList.remove("chat-open");
    panel.classList.add("chat-close");
    iconOpen.classList.remove("hidden");
    iconClose.classList.add("hidden");

    setTimeout(() => {
      panel.classList.add("hidden");
      panel.style.display = "";
    }, 200);
  }
}

/* ------------------------------------------------------------
   14f. INIT CHAT (called from DOMContentLoaded)
   ------------------------------------------------------------ */
function initChat() {
  // Load persisted history
  chatHistory = chatLoadHistory();

  // If history had messages, don't show suggestions
  if (chatHistory.length > 0) {
    document.getElementById("chat-suggestions").style.display = "none";
  }

  // FAB toggle
  document.getElementById("chat-fab").addEventListener("click", chatToggle);

  // Send on button click
  document.getElementById("chat-send").addEventListener("click", () => {
    chatSendMessage(document.getElementById("chat-input").value);
  });

  // Send on Enter key
  document.getElementById("chat-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      chatSendMessage(document.getElementById("chat-input").value);
    }
  });

  // Quick suggest chips
  document.querySelectorAll(".chat-suggest").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!chatOpen) chatToggle();
      setTimeout(() => chatSendMessage(btn.textContent), 150);
    });
  });

  // Clear history button
  document.getElementById("chat-clear-btn").addEventListener("click", () => {
    chatHistory = [];
    localStorage.removeItem(CHAT_LS_KEY);
    document.getElementById("chat-messages").innerHTML = "";
    document.getElementById("chat-suggestions").style.display = "flex";
    chatAppendMessage("bot", `Riwayat percakapan telah dihapus. Ada yang bisa saya bantu? 😊`);
    chatHistory = [];  // reset after welcome
  });

  // Close panel if user clicks outside of it
  document.addEventListener("click", (e) => {
    const panel = document.getElementById("chat-panel");
    const fab   = document.getElementById("chat-fab");
    if (chatOpen && !panel.contains(e.target) && !fab.contains(e.target)) {
      chatToggle();
    }
  });
}

/* ============================================================
   Patch DOMContentLoaded to include initChat()
   ============================================================ */
// Re-hook DOMContentLoaded to also init chat
// (The original DOMContentLoaded already fired renderDocCards etc.)
// We use a second listener — safe because DOM is not yet complete
// when script loads if placed before </body>.
document.addEventListener("DOMContentLoaded", initChat);
