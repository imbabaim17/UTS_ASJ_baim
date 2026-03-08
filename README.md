SMKN 22 JAKARTA - Aplikasi CRUD Siswa
Deskripsi

Proyek ini merupakan aplikasi web untuk manajemen data siswa berbasis CRUD (Create, Read, Update, Delete). Aplikasi ini menggunakan microservice architecture dan menampilkan data dalam bentuk tabel serta visualisasi chart.
Fitur utama meliputi:

Penambahan, pengeditan, dan penghapusan data siswa.

Tabel data siswa lengkap dengan kolom: Nama, Kelas, Email, dsb.

Tampilan chart interaktif untuk visualisasi statistik siswa.

Upload dan manajemen file siswa.
Fitur

CRUD Data Siswa

Tambah siswa baru

Edit data siswa

Hapus siswa

Visualisasi Chart

Chart menampilkan statistik siswa (misal jumlah per kelas)

Keterangan chart di sisi kiri, chart di sisi kanan

Upload File

Menampilkan file yang sudah di-upload

Bisa delete atau refresh file

Responsive Design

Layout ramah perangkat mobile

Header menampilkan "SMKN 22 JAKARTA"
eknologi

Frontend: HTML, CSS, JavaScript

Backend: PHP (microservice), MySQL

Charting: Chart.js atau library sejenis

Containerization: Docker (opsional)

Instalasi

Clone repository:

git clone <URL_REPO>
cd nama-proyek

Jalankan server lokal (misal XAMPP atau Docker)

Import database db_siswa.sql ke MySQL

Sesuaikan konfigurasi koneksi database di config.php

struktur folder
/proyek-crud-siswa
│
├─ /assets
│   ├─ css/
│   ├─ js/
│   └─ images/
│
├─ /uploads
├─ index.php
├─ config.php
├─ add.php
├─ edit.php
├─ delete.php
└─ README.md

Cara Menggunakan

Buka aplikasi di browser: http://localhost/proyek-crud-siswa

Gunakan menu untuk menambah, mengedit, dan menghapus siswa

Lihat chart statistik di dashboard

Upload file siswa melalui menu upload, kelola file sesuai kebutuhan

Catatan

Pastikan MySQL dan server PHP aktif.

Email siswa yang ditambahkan harus valid agar tidak muncul undefined.

Sesuaikan ukuran header dan layout chart sesuai preferensi.

Kontributor

Ibrahim Rahman Shaleh
