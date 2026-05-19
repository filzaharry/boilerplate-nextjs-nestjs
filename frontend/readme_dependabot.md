# 🤖 Panduan Aktivasi & Manajemen GitHub Dependabot

Dokumen ini menjelaskan langkah-langkah lengkap untuk mengaktifkan, mengonfigurasi, dan mengelola **GitHub Dependabot** untuk mendeteksi serta memperbaiki celah keamanan (*vulnerabilities*) pada dependensi proyek Anda secara otomatis.

---

## 🚀 Apa itu Dependabot?

**Dependabot** adalah layanan keamanan bawaan GitHub yang bekerja dengan cara:
1. **Memantau dependensi**: Mendeteksi jika ada pustaka (*library*) dalam `package.json` Anda yang memiliki celah keamanan.
2. **Memberikan peringatan**: Mengirimkan notifikasi jika ditemukan kerentanan.
3. **Memperbaiki otomatis**: Membuat *Pull Request* (PR) otomatis untuk memperbarui versi pustaka yang rentan ke versi yang sudah aman.

---

## ⚙️ Langkah 1: Struktur Konfigurasi

File konfigurasi Dependabot telah dibuat di direktori proyek Anda:
📂 **`.github/dependabot.yml`**

Isi konfigurasinya adalah sebagai berikut:
```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/" # Lokasi package.json di root git
    schedule:
      interval: "weekly" # Melakukan scanning seminggu sekali
      day: "monday"
      time: "09:00"
      timezone: "Asia/Jakarta"
    open-pull-requests-limit: 5 # Membatasi max 5 PR terbuka agar tidak spamming
    groups:
      production-dependencies:
        applies-to: version-updates
        patterns:
          - "*" # Mengelompokkan update menjadi 1 PR jika memungkinkan
```

---

## 📤 Langkah 2: Push ke GitHub

Agar Dependabot mendeteksi konfigurasi tersebut, push file ini ke repositori GitHub Anda:

```bash
# Tambahkan file ke staging git
git add .github/dependabot.yml

# Buat commit
git commit -m "chore: add dependabot security scanner config"

# Push ke branch utama Anda (misalnya main atau master)
git push origin main
```

---

## 🔐 Langkah 3: Aktifkan Fitur di Dashboard GitHub

Jika repositori GitHub Anda bersifat **Private** (untuk repositori Public, fitur ini biasanya langsung aktif otomatis), Anda perlu mengaktifkannya secara manual:

1. Buka halaman repositori Anda di **GitHub**.
2. Klik tab **Settings** di bagian atas kanan.
3. Pada menu navigasi sebelah kiri, cari bagian **Security** dan klik **Code security and analysis** (atau **Code security**).
4. Di halaman tersebut, aktifkan fitur-fitur berikut dengan mengklik tombol **Enable**:
   * **Dependency graph** (Grafik dependensi proyek Anda).
   * **Dependabot alerts** (Pemberitahuan jika ada celah keamanan terdeteksi).
   * **Dependabot security updates** (Pembuatan Pull Request otomatis untuk perbaikan).

---

## 🛠️ Langkah 4: Cara Kerja & Penanganan Pull Request

Setelah aktif, Dependabot akan bekerja di latar belakang. Jika ditemukan celah keamanan pada dependensi Anda (misalnya Next.js versi lama):

1. **Pull Request Otomatis**: Dependabot akan membuat PR dengan judul seperti `Bump next from 16.2.4 to 16.2.5`.
2. **Review Perubahan**: Buka PR tersebut di GitHub untuk melihat ringkasan perubahan dan daftar *changelog*.
3. **Uji Kode**: Pastikan tes otomatis (jika ada) atau aplikasi Anda berjalan dengan baik dengan versi baru tersebut.
4. **Merge**: Klik **Merge pull request** untuk menerapkan pembaruan ke cabang utama Anda.

---

> [!TIP]
> **Mengapa Dependensi Berkelompok (*Dependency Grouping*)?**  
> Konfigurasi kita menggunakan fitur `groups`. Fitur ini sangat berguna karena Dependabot akan mencoba mengumpulkan beberapa pembaruan pustaka ke dalam **satu Pull Request tunggal** daripada membuat puluhan PR terpisah, sehingga menjaga tab Pull Request Anda tetap bersih dan rapi!
