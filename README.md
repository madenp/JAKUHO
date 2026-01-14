# 📋 Aplikasi Antrian Pemeriksaan Jurnal JAK

Sistem manajemen antrian digital untuk pemeriksaan jurnal JAK dengan Google Sheets sebagai backend. Aplikasi ini dioptimalkan untuk penggunaan mobile dan dapat di-deploy ke GitHub Pages.

## ✨ Fitur

- 🎯 **Ambil No Antrian Baru** - User dapat mengambil nomor antrian baru dengan memasukkan nama
- 📝 **Ambil No Antrian Revisi** - User dapat mengambil nomor antrian untuk revisi dengan memilih nama dari daftar yang perlu revisi
- 📊 **Dashboard Real-time** - Menampilkan statistik dan antrian yang belum diperiksa
- 🔍 **Cek Status Antrian** - User dapat mencari status antrian mereka berdasarkan nama
- 🔄 **Manual Refresh** - Tombol refresh untuk memperbarui data terbaru
- 📱 **Mobile Responsive** - Dioptimalkan untuk penggunaan di smartphone
- 🎨 **Modern UI** - Desain modern dengan dark theme dan animasi smooth
- ☁️ **Cloud Backend** - Menggunakan Google Sheets sebagai database

## 🚀 Cara Setup

### 1. Persiapan Google Sheets

1. Buat Google Spreadsheet baru
2. Buat sheet dengan nama **"Antrian"**
3. Tambahkan header di baris pertama:
   ```
   No | Nama | Status | Link
   ```
   **Catatan**: Struktur baru hanya 4 kolom (tanpa Time)
4. Catat **Spreadsheet ID** dari URL spreadsheet Anda:
   ```
   https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit
   ```

### 2. Setup Google Apps Script

1. Di Google Spreadsheet, klik **Extensions** > **Apps Script**
2. Hapus kode default dan copy-paste isi file `Code.gs`
3. Update konfigurasi di baris 9:
   ```javascript
   const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';
   ```
   Ganti dengan Spreadsheet ID Anda
4. Klik **Save** (💾)
5. Jalankan fungsi `initializeSheet` untuk setup awal:
   - Pilih fungsi `initializeSheet` dari dropdown
   - Klik **Run**
   - Authorize aplikasi jika diminta
6. Deploy sebagai Web App:
   - Klik **Deploy** > **New deployment**
   - Pilih type: **Web app**
   - Konfigurasi:
     - Description: "Antrian JAK API"
     - Execute as: **Me**
     - Who has access: **Anyone**
   - Klik **Deploy**
   - Copy **Web app URL** yang diberikan

### 3. Konfigurasi Frontend

1. Buka file `app.js`
2. Update konfigurasi di baris 7:
   ```javascript
   SCRIPT_URL: 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE'
   ```
   Ganti dengan Web App URL dari langkah sebelumnya
3. Save file

### 4. Testing Lokal

1. Buka `index.html` di browser
2. Atau gunakan Live Server:
   ```bash
   # Jika menggunakan VS Code Live Server extension
   # Klik kanan pada index.html > Open with Live Server
   ```

### 5. Deploy ke GitHub Pages

1. Buat repository baru di GitHub
2. Push semua file ke repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Aplikasi Antrian JAK"
   git branch -M main
   git remote add origin https://github.com/username/repo-name.git
   git push -u origin main
   ```
3. Enable GitHub Pages:
   - Buka **Settings** > **Pages**
   - Source: **Deploy from a branch**
   - Branch: **main** / **root**
   - Klik **Save**
4. Akses aplikasi di: `https://username.github.io/repo-name/`

## 📁 Struktur File

```
Aplikasi Antrian JAK/
├── index.html          # Halaman utama
├── style.css           # Styling dan desain
├── app.js              # Logic aplikasi
├── Code.gs             # Google Apps Script backend
└── README.md           # Dokumentasi
```

## 🎯 Cara Penggunaan

### Untuk User (Mahasiswa)

#### Mengambil Nomor Antrian Baru
1. Buka aplikasi di browser
2. Klik tombol **"Ambil No Antrian Baru"** (tombol biru dengan ikon 🎯)
3. Masukkan nama akun Google Classroom
4. Klik **"Kirim"**
5. Nomor antrian akan ditampilkan
6. Backend otomatis mengatur:
   - **No**: Nomor urut berikutnya (auto-increment)
   - **Status**: "Belum di Periksa" (default)
   - **Link**: Kosong (akan diisi admin jika perlu)
7. Tunggu giliran Anda

#### Mengambil Nomor Antrian Revisi
1. Buka aplikasi di browser
2. Klik tombol **"Ambil No Antrian Revisi"** (tombol pink dengan ikon 📝)
3. Pilih nama Anda dari daftar yang muncul
   - Hanya nama dengan status "Revisi" yang akan ditampilkan
   - Link artikel dari entry revisi akan otomatis di-copy
4. Klik pada nama Anda
5. Nomor antrian baru akan dibuat dengan:
   - **No**: Nomor urut baru (auto-increment)
   - **Status**: "Belum di Periksa" (untuk masuk antrian lagi)
   - **Link**: Di-copy dari entry revisi sebelumnya
6. Tunggu giliran Anda untuk pemeriksaan ulang

**Catatan**: Jika tidak ada data dengan status "Revisi", akan muncul pesan bahwa tidak ada data revisi. Silakan ambil nomor antrian baru.

#### Cek Status Antrian
1. Klik tombol **"Cek Status Antrian"** di dashboard
2. Masukkan nama Anda di kolom pencarian
3. Klik **"Cari"** atau tekan Enter
4. Status antrian Anda akan ditampilkan:
   - Nomor antrian
   - Status (Belum di Periksa / Revisi / Selesai)
   - Link artikel (jika sudah ditambahkan)

#### Refresh Data
- Klik tombol refresh (🔄) di pojok kanan judul "Antrian Belum Diperiksa" untuk memperbarui data terbaru

### Untuk Admin (Pemeriksa)

1. Buka Google Spreadsheet
2. Data antrian akan muncul otomatis dengan struktur:
   - **No**: Nomor antrian (auto-increment)
   - **Nama**: Nama mahasiswa
   - **Status**: Default "Belum di Periksa"
   - **Link**: Kosong (bisa diisi manual)
3. Update kolom **"Status"** setelah pemeriksaan:
   - "Belum di Periksa" → "Revisi" atau "Selesai"
4. Tambahkan **"Link"** artikel jika diperlukan
5. Perubahan akan terlihat di dashboard setelah user melakukan refresh

## 🎨 Fitur UI/UX

- **Dark Theme** - Nyaman untuk mata
- **Gradient Animations** - Transisi yang smooth
- **Glassmorphism** - Efek modern dan premium
- **Micro-interactions** - Hover effects dan animasi
- **Mobile-First Design** - Optimized untuk smartphone
- **Search Functionality** - Pencarian cepat berdasarkan nama
- **Manual Refresh** - Kontrol update data oleh user

## 🔧 Troubleshooting

### Data tidak muncul
- Pastikan `SCRIPT_URL` sudah benar di `app.js`
- Pastikan Google Apps Script sudah di-deploy sebagai Web App
- Pastikan akses Web App diset ke "Anyone"
- Check browser console untuk error messages

### Error saat submit
- Pastikan `SPREADSHEET_ID` benar di `Code.gs`
- Pastikan sheet bernama "Antrian" sudah ada
- Pastikan Apps Script sudah di-authorize
- Re-deploy Web App dengan versi baru

### Tidak bisa akses dari GitHub Pages
- Pastikan CORS tidak diblock
- Pastikan Web App access diset ke "Anyone"
- Check network tab di browser DevTools

## 📝 Catatan Penting

1. **CORS**: Google Apps Script Web App mendukung CORS, jadi aman untuk GitHub Pages
2. **Rate Limiting**: Google Apps Script memiliki quota limit, monitor penggunaan di Apps Script dashboard
3. **Security**: Data bersifat public karena akses "Anyone", jangan simpan data sensitif
4. **Backup**: Selalu backup Google Spreadsheet secara berkala

## 🔄 Update Deployment

Jika ada perubahan di Google Apps Script:

1. Edit kode di Apps Script editor
2. Klik **Deploy** > **Manage deployments**
3. Klik ⚙️ (Edit) pada deployment aktif
4. Pilih **New version**
5. Klik **Deploy**

URL Web App akan tetap sama, tidak perlu update `app.js`.

## 📱 Browser Support

- ✅ Chrome (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 👨‍💻 Developer

**Made Ngurah Purnaman**  
© 2026

Dibuat dengan ❤️ untuk manajemen antrian yang lebih efisien.

## 📄 License

Free to use for educational purposes.

---

**Selamat menggunakan! 🎉**

Jika ada pertanyaan atau masalah, silakan buat issue di repository ini.
