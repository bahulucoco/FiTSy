# FiTSy PWA — File Tracking System
**Bahagian Perkhidmatan Farmasi Melaka**

Folder ini ialah aplikasi PWA FiTSy, iaitu aplikasi yang boleh dipasang di telefon dan komputer. Ia dihoskan secara percuma di **GitHub Pages**. Semua data masih disimpan di Google Sheet dan diproses oleh Google Apps Script (Code.gs) yang sedia ada.

```
Telefon / PC  ──►  GitHub Pages (paparan PWA)  ──►  Apps Script (Code.gs)  ──►  Google Sheet
```

## Kandungan folder

| Fail | Kegunaan |
|---|---|
| `index.html` | Aplikasi FiTSy, sama seperti Index.html di Apps Script |
| `config.js` | **Tetapan: tampal URL Web App di sini** |
| `manifest.webmanifest` | Maklumat aplikasi (nama, ikon, warna) |
| `sw.js` | Service Worker supaya aplikasi dibuka pantas dan boleh dipasang |
| `intro.mp4` | Video pembukaan (dimainkan di komputer sahaja) |
| `icons/` dan `favicon.ico` | Ikon aplikasi |
| `.nojekyll` | Fail kosong untuk GitHub Pages (tidak wajib) |

---

## LANGKAH PEMASANGAN

### Langkah 1: Pastikan Apps Script sedia
1. Buka Apps Script dan pergi ke **Deploy → Manage deployments → ✏️ Edit**.
2. Tetapkan:
   - **Execute as:** Me
   - **Who has access:** **Anyone** (wajib, supaya PWA boleh berhubung dengan Apps Script)
3. Pilih **Version: New version**, kemudian klik **Deploy**.
4. **Salin "Web app URL"**, iaitu alamat yang berakhir dengan `/exec`.

### Langkah 2: Cipta repositori GitHub
1. Log masuk di https://github.com, atau daftar akaun percuma.
2. Klik butang **+** di penjuru kanan atas dan pilih **New repository**.
3. Isi:
   - **Repository name:** `fitsy`
   - Pilih **Public** (GitHub Pages percuma memerlukan repositori Public)
4. Klik **Create repository**.

### Langkah 3: Muat naik fail
1. Ekstrak fail ZIP di komputer.
2. Di halaman repositori baharu, klik pautan **"uploading an existing file"**.
3. Buka folder yang diekstrak, pilih **semua fail dan folder `icons`**, kemudian seret ke kotak muat naik GitHub.
   - Pastikan folder `icons` turut dimuat naik bersama kandungannya.
   - Fail `.nojekyll` mungkin tersembunyi di Windows. Ia tidak wajib, jadi tidak mengapa jika tertinggal.
4. Klik **Commit changes**.

### Langkah 4: Tampal URL Web App dalam `config.js`
1. Dalam repositori, klik fail **`config.js`**, kemudian klik ikon pensel ✏️ (*Edit this file*).
2. Gantikan `TAMPAL_URL_WEB_APP_DI_SINI` dengan URL dari Langkah 1. Contoh:
   ```js
   API_URL: 'https://script.google.com/macros/s/AKfycb.................../exec',
   ```
3. Klik **Commit changes**.

### Langkah 5: Aktifkan GitHub Pages
1. Dalam repositori, pergi ke **Settings → Pages** (menu kiri).
2. Di bahagian **Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `main` dan folder `/ (root)`, kemudian klik **Save**
3. Tunggu 1–3 minit dan muat semula halaman. Alamat aplikasi akan dipaparkan:
   **`https://NAMA-AKAUN-ANDA.github.io/fitsy/`**

### Langkah 6: Kemas kini Google Sheet
1. Buka tab **Tetapan QR & Web App**.
2. Di sel kuning **C5**, gantikan URL lama dengan alamat GitHub Pages dari Langkah 5.
3. Kesannya:
   - Kod QR kulit fail baharu dan pautan dalam emel Penjaga Bilik Fail akan membuka PWA.
   - Kod QR lama yang sudah dicetak **masih berfungsi** kerana Web App Apps Script masih aktif.

### Langkah 7: Pasang aplikasi di peranti
| Peranti | Cara |
|---|---|
| **Android (Chrome)** | Buka alamat aplikasi, tekan menu ⋮ dan pilih **Install app** / **Add to Home screen** |
| **iPhone / iPad (Safari)** | Buka alamat aplikasi, tekan butang Kongsi ⬆️ dan pilih **Add to Home Screen** |
| **Komputer (Chrome / Edge)** | Klik ikon pasang ⊕ di hujung kanan bar alamat dan pilih **Install** |

> Pegawai perlu log masuk dengan OTP **sekali** pada aplikasi PWA, walaupun mereka sudah log masuk di versi Apps Script. Ini kerana PWA dikira sebagai laman yang berbeza.

---

## KEMAS KINI PADA MASA HADAPAN
1. Gantikan `index.html` di GitHub dengan versi baharu: buka fail, klik ✏️, tampal kod baharu, kemudian **Commit**.
2. Buka **`sw.js`** dan naikkan nombor versi, contohnya `fitsy-v8.2` menjadi `fitsy-v8.3`, kemudian **Commit**.
   Langkah ini memastikan semua telefon menerima versi terbaharu.
3. Perubahan pada **Code.gs** tidak memerlukan kemas kini GitHub. Cukup **Deploy → New version** di Apps Script. URL `/exec` kekal sama.

## VIDEO PEMBUKAAN
- Video hanya dimainkan apabila FiTSy dibuka di **komputer**, bukan di telefon atau tablet.
- Video dimainkan tanpa bunyi pada mulanya kerana pelayar menyekat autoplay berbunyi. Klik **🔇 Bunyi** untuk menghidupkan bunyi, atau **Langkau ›** (atau kekunci Esc) untuk terus ke sistem.
- Untuk menukar video: gantikan `intro.mp4` dengan video lain (format MP4/H.264) menggunakan nama yang sama.
- Untuk tidak memaparkan video: dalam `config.js`, tukar kepada `VIDEO_INTRO: ''`.
- **Versi Apps Script juga boleh memaparkan video ini.** Dalam Index.html di Apps Script, cari baris
  `var URL_VIDEO_INTRO = KONFIG.VIDEO_INTRO || '';`
  dan gantikan `''` dengan `'https://NAMA-AKAUN-ANDA.github.io/fitsy/intro.mp4'`.

## MASALAH LAZIM
| Mesej | Penyelesaian |
|---|---|
| *Tetapan Belum Lengkap* | `API_URL` dalam `config.js` belum diisi atau tidak bermula dengan `https://script.google.com/` |
| *Respons pelayan tidak sah* | Semak semula URL `/exec`. Pastikan Deploy **Who has access: Anyone** dan **New version** telah dijalankan |
| Halaman 404 di GitHub | Tunggu beberapa minit selepas Langkah 5. Pastikan `index.html` berada di akar repositori, bukan di dalam subfolder |
| Perubahan tidak kelihatan | Naikkan nombor `VERSI` dalam `sw.js`, kemudian tutup dan buka semula aplikasi |

## KESELAMATAN
- Repositori **Public** hanya mendedahkan kod paparan dan logo. **Tiada data pegawai atau rekod fail** disimpan di GitHub.
- Semua data kekal di Google Sheet dan hanya boleh dicapai selepas log masuk OTP.

---
<sub>VC.bahulucoco</sub>
