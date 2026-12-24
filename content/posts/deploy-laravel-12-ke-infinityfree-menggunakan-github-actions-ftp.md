---
title: "Deploy Laravel 12 ke InfinityFree Menggunakan GitHub Actions & FTP"
date: "2026-09-11T22:09:33.929Z"
excerpt: "Panduan step-by-step untuk pemula: dari project Laravel di komputer sampai otomatis ter-deploy ke InfinityFree setiap kali melakukan git push. Kalau kamu…"
---

> **Panduan step-by-step untuk pemula:** dari project Laravel di komputer sampai otomatis ter-deploy ke InfinityFree setiap kali melakukan `git push`.

Kalau kamu punya project **Laravel 14** dan ingin membuatnya online secara gratis menggunakan **InfinityFree**, salah satu cara yang cukup praktis adalah menggunakan:

*   **Laravel 14** → aplikasi yang kita deploy
    
*   **GitHub** → menyimpan source code
    
*   **GitHub Actions** → otomatis menjalankan proses deployment
    
*   **FTP** → mengirim file ke InfinityFree
    
*   **InfinityFree** → hosting gratis
    

Jadi nantinya alurnya seperti ini:

```text
Laptop
   │
   │ git push
   ▼
GitHub
   │
   │ GitHub Actions
   ▼
FTP
   │
   ▼
InfinityFree
   │
   ▼
Website Laravel kamu
```

* * *

# 1\. Persiapan

Sebelum mulai, pastikan kamu sudah memiliki:

*   Laravel 12
    
*   PHP
    
*   Composer
    
*   Git
    
*   VS Code atau text editor lainnya
    
*   Akun GitHub
    
*   Akun InfinityFree
    
*   FTP username & password dari InfinityFree
    

Kalau Laravel belum ada, kamu bisa membuat project baru:

```bash
composer create-project laravel/laravel laravel-app
```

Masuk ke project:

```bash
cd laravel-app
```

Jalankan Laravel:

```bash
php artisan serve
```

Kemudian buka:

```text
http://localhost:8000
```

Kalau halaman Laravel muncul, berarti project sudah siap.

* * *

# 2\. Siapkan `.env`

Sebelum deploy, kita perlu menyiapkan konfigurasi environment.

Buka file:

```text
.env
```

## Jika aplikasi tidak menggunakan database

Misalnya aplikasi sederhana yang hanya menggunakan session/file:

```env
DB_CONNECTION=
DB_HOST=
DB_PORT=
DB_DATABASE=
DB_USERNAME=
DB_PASSWORD=

SESSION_DRIVER=file
```

Untuk aplikasi sederhana, ini sudah cukup.

* * *

## Jika menggunakan MySQL

InfinityFree menyediakan database MySQL.

Masuk ke **Control Panel InfinityFree**, kemudian cari bagian:

```text
MySQL Databases
```

Buat database baru.

Biasanya kamu akan mendapatkan informasi seperti:

```text
Database:
epiz_XXXXXXXX_myapp

Username:
epiz_XXXXXXXX

Hostname:
sqlXXX.epizy.com

Password:
********
```

Kemudian konfigurasi Laravel:

```env
DB_CONNECTION=mysql
DB_HOST=sqlXXX.epizy.com
DB_PORT=3306
DB_DATABASE=epiz_XXXXXXXX_myapp
DB_USERNAME=epiz_XXXXXXXX
DB_PASSWORD=your_password
```

> **Penting:** sesuaikan semua nilai dengan informasi database milikmu.

* * *

# 3\. Upload Database

Kalau aplikasi menggunakan database, database lokal juga harus dipindahkan ke InfinityFree.

Salah satu cara paling mudah adalah menggunakan **phpMyAdmin**.

### Export database lokal

Kalau menggunakan XAMPP, Laragon, atau MySQL lokal, buka phpMyAdmin.

Pilih database Laravel kamu.

Kemudian:

```text
Export
→ Quick
→ SQL
→ Export
```

Kamu akan mendapatkan file:

```text
database.sql
```

### Import ke InfinityFree

Buka phpMyAdmin dari InfinityFree.

Pilih database yang tadi dibuat.

Kemudian:

```text
Import
→ Choose File
→ database.sql
→ Import
```

Tunggu sampai proses selesai.

Sekarang struktur database lokal kamu sudah ada di server.

* * *

# 4\. Buat `.htaccess` di Root Project

Ini bagian yang cukup penting.

Secara default Laravel memiliki folder:

```text
public/
```

Sebagai document root.

Tetapi pada hosting seperti InfinityFree, kita akan meng-upload project Laravel ke:

```text
htdocs/
```

Kita perlu mengarahkan request dari root menuju folder `public`.

Buat file:

```text
.htaccess
```

di **root project Laravel**.

Strukturnya menjadi:

```text
laravel-app/
├── app/
├── bootstrap/
├── config/
├── database/
├── public/
├── resources/
├── routes/
├── storage/
├── vendor/
├── .env
├── .htaccess
├── artisan
└── composer.json
```

Isi `.htaccess`:

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On

    RewriteRule ^(.*)$ public/$1 [L]
</IfModule>
```

Dengan konfigurasi tersebut, ketika user membuka:

```text
https://domainkamu.com
```

request akan diarahkan ke:

```text
public/
```

* * *

# 5\. Pastikan `vendor/` Ikut Di-upload

Nah, ini salah satu perbedaan penting antara deployment Laravel ke VPS dan hosting gratis seperti InfinityFree.

Biasanya di project Laravel terdapat:

```text
/vendor
```

dan `.gitignore` Laravel akan mengabaikannya.

Contohnya:

```gitignore
/vendor
```

Masalahnya, InfinityFree **tidak menjalankan Composer untuk kita**.

Artinya kita tidak bisa mengandalkan:

```bash
composer install
```

di server.

Jadi folder:

```text
vendor/
```

harus ikut dikirim ke server.

Sebelum melakukan deployment, jalankan:

```bash
composer install --no-dev --optimize-autoloader
```

Kemudian pastikan folder:

```text
vendor/
```

ada di project.

* * *

# 6\. Jangan Commit `.env` ke GitHub

Di sinilah saya sarankan **sedikit mengubah pendekatan dari artikel asli**.

Artikel tersebut menyarankan menghapus/comment `.gitignore` supaya `.env` dan `vendor/` ikut di-push ke GitHub.

Untuk `vendor/`, itu memang diperlukan jika server tidak punya Composer.

Tetapi **jangan upload** `.env` **yang berisi password database ke repository GitHub**.

Lebih aman:

```text
GitHub
   │
   ├── source code
   ├── vendor/
   └── workflow
       
InfinityFree
   │
   └── .env
```

Jadi `.env` tetap berada di server dan tidak disimpan di GitHub.

Kalau `.env` sudah pernah terlanjur di-commit ke repository, **jangan hanya menghapus file tersebut dari working directory**. Password database yang pernah masuk Git tetap ada di history repository. Sebaiknya ganti credential yang sudah terekspos.

* * *

# 7\. Pastikan `vendor/` Tidak Di-ignore

Buka:

```text
.gitignore
```

Cari:

```gitignore
/vendor
```

Hapus atau comment:

```gitignore
# /vendor
```

Jadi Git akan melihat folder:

```text
vendor/
```

* * *

# 8\. Buat Repository GitHub

Buka GitHub dan buat repository baru.

Misalnya:

```text
laravel-infinityfree
```

Jangan lupa mencatat URL repository kamu.

Contohnya:

```text
https://github.com/username/laravel-infinityfree
```

* * *

# 9\. Buat GitHub Actions

Di root project Laravel, buat folder:

```text
.github/workflows/
```

Kemudian buat file:

```text
.github/workflows/infinity-free.yml
```

Struktur project:

```text
laravel-app/
├── .github/
│   └── workflows/
│       └── infinity-free.yml
├── app/
├── bootstrap/
├── config/
├── database/
├── public/
├── resources/
├── routes/
├── storage/
├── vendor/
├── .env
├── .htaccess
├── artisan
└── composer.json
```

* * *

# 10\. Isi Workflow GitHub Actions

Masukkan:

```yaml
name: Deploy to InfinityFree

on:
  workflow_dispatch:
  push:
    branches:
      - main

jobs:
  deploy:
    name: Deploy via FTP
    runs-on: ubuntu-latest

    steps:
      - name: Get latest code
        uses: actions/checkout@v4

      - name: Deploy to InfinityFree via FTP
        uses: SamKirkland/FTP-Deploy-Action@v4.3.5
        with:
          server: ftpupload.net
          username: ${{ secrets.FTP_USERNAME }}
          password: ${{ secrets.FTP_PASSWORD }}
          server-dir: /yourdomain.com/htdocs/
          timeout: 86400000
          log-level: standard
```

Ada satu bagian yang harus kamu ubah:

```yaml
server-dir: /yourdomain.com/htdocs/
```

* * *

# 11\. Tentukan `server-dir`

Lokasi FTP InfinityFree berbeda tergantung jenis domain yang digunakan.

### Main Domain

Kalau menggunakan domain utama:

```yaml
server-dir: /htdocs/
```

### Addon Domain

Kalau menggunakan addon domain:

```yaml
server-dir: /yourdomain.com/htdocs/
```

Misalnya domain kamu:

```text
mylaravelapp.com
```

maka:

```yaml
server-dir: /mylaravelapp.com/htdocs/
```

Pastikan path ini sesuai dengan struktur FTP akun InfinityFree kamu.

* * *

# 12\. Buat GitHub Secrets

Sekarang kita perlu menyimpan username dan password FTP.

Jangan menuliskan password langsung di:

```yaml
infinity-free.yml
```

Jangan seperti ini:

```yaml
username: epiz_12345678
password: password123
```

Gunakan **GitHub Secrets**.

Masuk ke repository GitHub:

```text
Settings
→ Secrets and variables
→ Actions
```

Klik:

```text
New repository secret
```

Buat:

### Secret pertama

Name:

```text
FTP_USERNAME
```

Value:

```text
username FTP InfinityFree kamu
```

### Secret kedua

Name:

```text
FTP_PASSWORD
```

Value:

```text
password FTP kamu
```

Workflow tadi akan membaca:

```yaml
username: ${{ secrets.FTP_USERNAME }}
password: ${{ secrets.FTP_PASSWORD }}
```

Jadi password tidak ditulis langsung di source code.

* * *

# 13\. Inisialisasi Git

Sekarang buka terminal di root project:

```bash
git init
```

Tambahkan semua file:

```bash
git add .
```

Cek:

```bash
git status
```

Pastikan file penting seperti:

```text
vendor/
.github/workflows/infinity-free.yml
.htaccess
```

masuk ke commit.

**Pastikan** `.env` **tidak ikut ter-commit.**

* * *

# 14\. Commit Project

Buat commit pertama:

```bash
git commit -m "Initial Laravel deployment setup"
```

Kemudian ubah branch menjadi:

```bash
git branch -M main
```

* * *

# 15\. Hubungkan ke GitHub

Tambahkan repository:

```bash
git remote add origin https://github.com/USERNAME/REPOSITORY.git
```

Contohnya:

```bash
git remote add origin https://github.com/fardannozami/laravel-infinityfree.git
```

Kemudian push:

```bash
git push -u origin main
```

* * *

# 16\. GitHub Actions Akan Jalan Otomatis

Karena workflow kita memiliki:

```yaml
on:
  push:
    branches:
      - main
```

maka setiap kali kamu menjalankan:

```bash
git push
```

GitHub Actions otomatis berjalan.

Alurnya:

```text
Edit Laravel
      ↓
git add .
      ↓
git commit
      ↓
git push
      ↓
GitHub
      ↓
GitHub Actions
      ↓
FTP
      ↓
InfinityFree
      ↓
Website Updated
```

🔥 Jadi setelah setup awal, deployment berikutnya cukup:

```bash
git add .
git commit -m "Update feature"
git push
```

* * *

# 17\. Cara Melihat Deployment

Di repository GitHub, buka:

```text
Actions
```

Kemudian pilih:

```text
Deploy to InfinityFree
```

Kamu akan melihat proses deployment.

Misalnya:

```text
✓ Get latest code
✓ Deploy to InfinityFree via FTP
```

Kalau semuanya berhasil, status workflow akan menjadi:

```text
✓ Success
```

* * *

# 18\. Deploy Manual

Kita juga memasukkan:

```yaml
workflow_dispatch:
```

Artinya deployment bisa dijalankan secara manual.

Masuk ke:

```text
GitHub
→ Actions
→ Deploy to InfinityFree
→ Run workflow
```

Kemudian pilih branch:

```text
main
```

Klik:

```text
Run workflow
```

Ini berguna kalau kamu ingin melakukan deploy ulang tanpa membuat commit baru.

* * *

# 19\. Hal Penting: `.env` di Server

Karena kita **tidak memasukkan** `.env` **ke GitHub**, kamu perlu membuat `.env` di server.

Gunakan FTP client seperti FileZilla untuk pertama kali.

Upload:

```text
.env
```

ke lokasi project di InfinityFree.

Isi dengan konfigurasi production:

```env
APP_NAME=Laravel
APP_ENV=production
APP_DEBUG=false
APP_URL=https://domainkamu.com

DB_CONNECTION=mysql
DB_HOST=sqlXXX.epizy.com
DB_PORT=3306
DB_DATABASE=epiz_XXXXXXXX_myapp
DB_USERNAME=epiz_XXXXXXXX
DB_PASSWORD=your_password

SESSION_DRIVER=file
```

**Jangan menggunakan:**

```env
APP_DEBUG=true
```

di production karena error Laravel dapat menampilkan informasi sensitif.

* * *

# 20\. Jangan Lupa `APP_KEY`

Laravel membutuhkan:

```env
APP_KEY=
```

Kalau project baru, biasanya sudah ada.

Contohnya:

```env
APP_KEY=base64:xxxxxxxxxxxxxxxx
```

**Jangan generate APP\_KEY baru setiap deployment.**

Kalau APP\_KEY berubah, data yang terenkripsi menggunakan key lama bisa tidak dapat dibaca lagi.

* * *

# 21\. Optimasi Laravel Sebelum Deploy

Sebelum push ke GitHub, jalankan:

```bash
composer install --no-dev --optimize-autoloader
```

Kemudian:

```bash
php artisan optimize
```

Kalau perlu:

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

Tapi hati-hati dengan `config:cache`: pastikan konfigurasi `.env` yang dibutuhkan sudah benar dan aplikasi memang siap menggunakan konfigurasi production.

* * *

# 22\. Bagaimana dengan `storage`?

Laravel menggunakan:

```text
storage/
```

untuk menyimpan berbagai file seperti:

```text
storage/logs/
storage/framework/
storage/app/
```

Pastikan folder yang diperlukan tersedia dan dapat ditulis oleh aplikasi.

Kalau aplikasi menggunakan:

```php
Storage::disk('public')
```

kamu juga perlu memastikan mekanisme penyimpanan/public file sesuai dengan keterbatasan InfinityFree.

* * *

# 23\. Bagaimana dengan Migration?

Di VPS biasanya kita bisa menjalankan:

```bash
php artisan migrate
```

langsung di server.

Namun pada shared hosting gratis seperti InfinityFree, kamu tidak selalu memiliki akses SSH/CLI.

Jadi untuk database awal, cara yang lebih sederhana adalah:

```text
Local MySQL
     ↓
Export .sql
     ↓
InfinityFree phpMyAdmin
     ↓
Import .sql
```

Untuk perubahan database berikutnya, kamu bisa membuat migration lalu menjalankannya dengan cara yang tersedia di hosting, atau melakukan perubahan database melalui phpMyAdmin jika hosting tidak menyediakan CLI.

* * *

# 24\. Keterbatasan InfinityFree

Sebelum menggunakan metode ini untuk production, ada beberapa hal yang perlu kamu pahami.

InfinityFree adalah **free hosting**, sehingga jangan menyamakannya dengan VPS.

Beberapa aplikasi Laravel modern mungkin membutuhkan fitur yang tidak tersedia atau terbatas pada shared hosting.

Terutama:

*   akses SSH/CLI
    
*   Composer di server
    
*   queue worker
    
*   scheduler
    
*   WebSocket
    
*   proses background yang selalu hidup
    
*   resource CPU/RAM
    
*   konfigurasi PHP/server tertentu
    

Jadi Laravel yang sederhana bisa lebih mudah dijalankan dibanding aplikasi yang membutuhkan worker atau proses background.

* * *

# 25\. Bagaimana dengan Queue Laravel?

Misalnya aplikasi kamu menggunakan:

```env
QUEUE_CONNECTION=database
```

dan menjalankan:

```bash
php artisan queue:work
```

di server.

Pada VPS, ini relatif mudah karena kita bisa menggunakan Supervisor.

Tetapi pada shared hosting seperti InfinityFree, proses worker yang berjalan terus-menerus bisa menjadi masalah karena kamu mungkin tidak memiliki akses untuk menjalankan proses background secara persistent.

Jadi kalau aplikasi membutuhkan:

```text
Queue Worker
Scheduler
WebSocket
Long-running process
```

**InfinityFree bukan pilihan yang ideal.**

* * *

# 26\. Masalah File Lebih dari 1 MB

InfinityFree memiliki batasan tertentu pada upload/file hosting.

Karena Laravel bisa menghasilkan project yang cukup besar, terutama jika:

```text
vendor/
node_modules/
```

ikut dikirim, deployment bisa menjadi lambat atau gagal.

**Jangan upload** `node_modules/` **jika tidak diperlukan.**

Kalau frontend asset sudah dibuild, cukup upload hasil build yang dibutuhkan.

Misalnya:

```bash
npm install
npm run build
```

Kemudian jangan memasukkan:

```text
node_modules/
```

ke repository/deployment.

* * *

# 27\. Kenapa Deployment Bisa Lama?

Project Laravel bisa memiliki ribuan file di:

```text
vendor/
```

Ketika GitHub Actions melakukan FTP deployment, file-file tersebut dikirim satu per satu.

Akibatnya deployment dapat memakan waktu cukup lama.

Jadi jangan kaget kalau deployment pertama jauh lebih lama dibanding deployment berikutnya.

* * *

# 28\. Troubleshooting

## Error: 500 Internal Server Error

Cek:

```env
APP_DEBUG=true
```

**hanya sementara untuk debugging**, lalu kembalikan:

```env
APP_DEBUG=false
```

Cek juga:

```text
storage/logs/laravel.log
```

* * *

## Error database

Periksa:

```env
DB_HOST=
DB_DATABASE=
DB_USERNAME=
DB_PASSWORD=
```

Jangan menggunakan:

```env
DB_HOST=127.0.0.1
```

kalau database berada di server database InfinityFree.

Gunakan hostname yang diberikan InfinityFree, misalnya:

```env
DB_HOST=sqlXXX.epizy.com
```

* * *

## Error `vendor/autoload.php` tidak ditemukan

Kemungkinan folder:

```text
vendor/
```

tidak ikut ter-upload.

Jalankan:

```bash
composer install --no-dev --optimize-autoloader
```

Kemudian pastikan:

```text
vendor/autoload.php
```

ada.

* * *

## CSS/JS tidak muncul

Pastikan asset production sudah dibuat:

```bash
npm install
npm run build
```

Kemudian pastikan hasil build seperti:

```text
public/build/
```

ikut ter-upload.

* * *

## Semua URL 404

Periksa `.htaccess`.

Root project harus memiliki:

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On

    RewriteRule ^(.*)$ public/$1 [L]
</IfModule>
```

Dan pastikan server InfinityFree mengaktifkan URL rewriting.

* * *

# 29\. Struktur Akhir Project

Setelah semuanya siap, kira-kira struktur project lokal:

```text
laravel-app/
│
├── .github/
│   └── workflows/
│       └── infinity-free.yml
│
├── app/
├── bootstrap/
├── config/
├── database/
├── public/
├── resources/
├── routes/
├── storage/
├── vendor/
│
├── .env
├── .gitignore
├── .htaccess
├── artisan
├── composer.json
└── package.json
```

Sedangkan di GitHub:

```text
GitHub
├── .github/
├── app/
├── bootstrap/
├── config/
├── database/
├── public/
├── resources/
├── routes/
├── storage/
├── vendor/
├── .htaccess
├── artisan
└── composer.json
```

`.env` **tidak perlu berada di repository GitHub**.

* * *

# 30\. Workflow Lengkap

Kalau diringkas, prosesnya seperti ini.

### Pertama kali

```bash
# Buat project
composer create-project laravel/laravel laravel-app

cd laravel-app

# Install dependency production
composer install --no-dev --optimize-autoloader

# Build frontend
npm install
npm run build

# Test
php artisan serve
```

Kemudian:

```bash
git init
git add .
git commit -m "Initial Laravel deployment"
git branch -M main
```

Hubungkan GitHub:

```bash
git remote add origin https://github.com/USERNAME/REPOSITORY.git
```

Push:

```bash
git push -u origin main
```

GitHub Actions kemudian otomatis menjalankan:

```text
GitHub
   ↓
GitHub Actions
   ↓
FTP Deploy
   ↓
InfinityFree
```

* * *

# 31\. Deployment Berikutnya

Setelah setup selesai, kamu tidak perlu melakukan semua langkah tadi lagi.

Misalnya kamu mengubah:

```text
app/Http/Controllers/UserController.php
```

Cukup:

```bash
git add .
git commit -m "Update user controller"
git push
```

GitHub Actions otomatis melakukan deployment.

🔥 **Jadi workflow sehari-harinya cukup:**

```bash
git add .
git commit -m "Your changes"
git push
```

* * *

# Kesimpulan

Deploy Laravel 12 ke InfinityFree menggunakan GitHub Actions + FTP bisa dilakukan tanpa VPS.

Arsitekturnya sederhana:

```text
             ┌──────────────┐
             │    Laptop    │
             │ Laravel 12   │
             └──────┬───────┘
                    │
                 git push
                    │
                    ▼
             ┌──────────────┐
             │    GitHub    │
             └──────┬───────┘
                    │
              GitHub Actions
                    │
                    ▼
             ┌──────────────┐
             │     FTP      │
             └──────┬───────┘
                    │
                    ▼
             ┌──────────────┐
             │ InfinityFree │
             │    htdocs    │
             └──────┬───────┘
                    │
                    ▼
             🌐 Laravel App
```

**Hal terpenting yang perlu diingat:**

1.  `vendor/` harus ikut ter-deploy karena Composer tidak dijalankan di server.
    
2.  Jangan memasukkan `.env` berisi credential ke GitHub.
    
3.  Buat `.htaccess` di root project untuk mengarahkan request ke `public/`.
    
4.  Database dapat di-export/import melalui phpMyAdmin.
    
5.  FTP credential simpan di **GitHub Secrets**.
    
6.  Setelah setup, deployment cukup dengan `git push`.
    
7.  InfinityFree cocok untuk **project Laravel sederhana**, tetapi kurang cocok untuk aplikasi yang membutuhkan queue worker, WebSocket, scheduler persistent, atau resource server yang lebih besar.
