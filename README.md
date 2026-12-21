# SiagaApi
### Sistem Informasi Geografis Pemetaan Lokasi Pendukung Penanganan Kebakaran

## 1. Nama Produk

**SiagaApi (Sistem Informasi Geografis Siaga Kebakaran)**

## 2. Deskripsi Produk

SiagaApi merupakan aplikasi WebGIS berbasis mobile yang dikembangkan untuk membantu penyediaan informasi spasial mengenai lokasi-lokasi yang dapat mendukung penanganan kebakaran. Aplikasi ini dirancang untuk memetakan dan menyajikan informasi mengenai keberadaan hidran, sumber air alternatif, serta gang atau akses jalan sempit yang berpotensi memengaruhi proses mobilisasi petugas pemadam kebakaran.

Aplikasi SiagaApi menyediakan beberapa fitur utama, yaitu visualisasi lokasi pada peta interaktif, penambahan dan pengelolaan titik lokasi, pencatatan informasi lokasi, serta pemanfaatan GPS untuk menentukan posisi pengguna. Data lokasi yang telah dimasukkan dapat ditampilkan dalam bentuk simbol pada peta maupun daftar sehingga memudahkan pengguna dalam memperoleh informasi spasial secara lebih terstruktur.

Melalui pemanfaatan teknologi WebGIS dan perangkat mobile, SiagaApi diharapkan dapat menjadi media pendukung dalam mengidentifikasi ketersediaan sumber air dan kondisi akses jalan sebagai bagian dari upaya meningkatkan kesiapsiagaan serta mendukung efektivitas penanganan kebakaran.

## 3. Komponen Pembangun Produk

Pengembangan aplikasi SiagaApi memanfaatkan beberapa teknologi dan perangkat lunak berikut.

| No. | Komponen | Fungsi |
|---|---|---|
| 1. | React Native | Membangun antarmuka aplikasi mobile. |
| 2. | Expo | Mendukung proses pengembangan dan pengujian aplikasi React Native. |
| 3. | JavaScript dan TypeScript | Bahasa pemrograman untuk mengembangkan logika dan pengelolaan data aplikasi. |
| 4. | React Navigation | Mengatur navigasi antarhalaman menggunakan bottom tab navigation. |
| 5. | Leaflet.js | Menampilkan peta interaktif, marker, dan garis jalur pada peta. |
| 6. | React Native WebView | Mengintegrasikan tampilan peta Leaflet ke dalam aplikasi React Native. |
| 7. | Firebase Firestore | Menyimpan dan mengelola data lokasi secara daring. |
| 8. | Expo Location | Mengakses GPS perangkat untuk memperoleh koordinat lokasi pengguna. |
| 9. | Material Community Icons | Menyediakan ikon untuk mendukung tampilan dan navigasi aplikasi. |

**Komponen utama aplikasi:**

- **Beranda:** Menampilkan halaman utama dan pengenalan aplikasi SiagaApi.
- **Peta Lokasi:** Menampilkan persebaran hidran, sumber air, dan gang sempit melalui peta interaktif dengan pilihan tampilan peta jalan dan citra satelit.
- **Daftar Lokasi:** Menampilkan data lokasi yang telah tersimpan serta mendukung pengelolaan data.
- **Formulir Titik:** Digunakan untuk menambahkan dan mengubah informasi lokasi, termasuk nama, jenis, catatan, dan koordinat.
- **Panduan:** Menyediakan petunjuk penggunaan fitur-fitur aplikasi SiagaApi.

## 4. Sumber Data

Data yang digunakan dalam pengembangan aplikasi SiagaApi berasal dari beberapa sumber berikut.

1. **GPS Perangkat:** Data koordinat geografis berupa lintang (latitude) dan bujur (longitude) yang diperoleh melalui fitur lokasi pada perangkat pengguna untuk mendukung penentuan posisi dan pencatatan titik lokasi.
2. **OpenStreetMap (OSM):** Digunakan sebagai sumber data peta dasar jalan untuk memberikan informasi geografis dan orientasi lokasi.
3. **Esri World Imagery:** Digunakan sebagai sumber citra satelit untuk memberikan gambaran kondisi permukaan bumi secara visual.
4. **Firebase Firestore:** Digunakan sebagai basis data daring untuk menyimpan dan mengelola informasi titik lokasi yang dimasukkan ke dalam aplikasi.

## 5. Tangkapan Layar Komponen Penting Produk

Berikut merupakan dokumentasi tampilan beberapa komponen utama aplikasi SiagaApi.

### 5.1 Halaman Beranda

Halaman Beranda merupakan tampilan awal aplikasi yang memberikan pengenalan mengenai SiagaApi serta akses menuju fitur-fitur utama.

<p align="center">
  <img src="screenshot/beranda.jpg" width="200" alt="Halaman Beranda SiagaApi">
</p>

### 5.2 Halaman Peta Lokasi

Halaman Peta Lokasi menampilkan persebaran objek hidran, sumber air, dan gang sempit dalam bentuk peta interaktif. Pengguna dapat melihat lokasi, menggunakan GPS, serta memilih tampilan peta jalan atau citra satelit.

<p align="center">
  <img src="screenshot/peta.jpg" width="200" alt="Halaman Peta SiagaApi">
</p>

### 5.3 Halaman Daftar Lokasi

Halaman Daftar Lokasi menyajikan informasi lokasi yang telah tersimpan berdasarkan jenis objek sehingga pengguna dapat melihat dan mengelola data dengan lebih mudah.

<p align="center">
  <img src="screenshot/daftar.jpg" width="200" alt="Halaman Daftar Lokasi SiagaApi">
</p>

### 5.4 Halaman Formulir Titik

Formulir Titik digunakan untuk menambahkan maupun mengubah informasi objek, seperti nama lokasi, jenis objek, catatan, dan koordinat geografis.

<p align="center">
  <img src="screenshot/tambahtitik.jpg" width="200" alt="Halaman Tambah Titik SiagaApi">
</p>

### 5.5 Halaman Panduan

Halaman Panduan berisi informasi dan petunjuk penggunaan aplikasi untuk membantu pengguna memahami fungsi setiap fitur yang tersedia.

<p align="center">
  <img src="screenshot/panduan.jpg" width="200" alt="Halaman Panduan SiagaApi">
</p>

---

**SiagaApi — Pemetaan Informasi Spasial untuk Mendukung Kesiapsiagaan Penanganan Kebakaran.**
