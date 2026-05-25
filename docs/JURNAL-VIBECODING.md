# JURNAL VIBECODING - MODERN WEATHER DASHBOARD

**Nama:** Imu Abdurroofi  
**Nama Proyek:** Modern Weather Dashboard  
**Kelas:** SMK RPL  
**Tanggal:** Mei 2026

---

## 1. Definisi Stack & Arsitektur

### Tech Stack yang Digunakan

Proyek ini menggunakan beberapa teknologi modern buat bikin dashboard cuaca yang kece abis:

| Teknologi | Kegunaan |
|-----------|----------|
| **React JS** | Library utama buat bikin UI interaktif |
| **Vite** | Build tool yang cepet banget dibanding CRA |
| **CSS Modules** | Styling terisolasi biar gak bentrok antar komponen |
| **React Router DOM** | Navigasi antar halaman (Home, Dashboard, About) |
| **React Icons** | Icons modern buat mempercantik UI |
| **Framer Motion** | Animasi smooth buat transisi dan hover |

### Arsitektur Folder

```
src/
 ├── components/     → Komponen reusable (Header, Sidebar, WeatherCard, SearchBar)
 ├── pages/          → Halaman utama (Home, Dashboard, About)
 ├── data/           → Data statis lokal (weatherData.js)
 ├── styles/         → (cadangan buat styling global)
 ├── assets/         → Gambar dan aset statis
 ├── App.jsx         → Entry point routing
 ├── main.jsx        → Entry point render
```

Arsitektur yang dipake adalah **component-based architecture**, di mana setiap bagian UI dipisah jadi komponen kecil yang bisa dipake ulang. Ini bikin kode lebih rapi dan gampang di-maintain.

### Routing Structure

```
/            → Home Page (Landing page)
/dashboard   → Weather Dashboard (Halaman utama cuaca)
/about       → About Page (Penjelasan project)
```

---

## 2. Strategi Prompting

### Cara Saya Menggunakan AI (Vibe Coding)

Saya menggunakan pendekatan **vibe coding**, yaitu coding dengan bantuan AI secara intensif. Strategi yang saya pake:

1. **Prompt Awal yang Detail**
   - Saya kasih deskripsi lengkap tentang project yang mau dibuat
   - Saya sebutin stack, fitur, dan struktur folder
   - Saya tentuin constraints (gak pake Tailwind, pake CSS Modules, dll)

2. **Iteratif Prompting**
   - Minta AI buat bikin file per file
   - Review hasilnya, minta perbaikan kalo ada yang kurang
   - Minta nambahin fitur atau animasi

3. **Prompt untuk Bug Fixing**
   - Kalo ada error, saya copy paste error message ke AI
   - Minta solusi spesifik

4. **Prompt Refinement**
   - Minta styling improvement
   - Minta responsive design
   - Minta tambahin animasi

### Contoh Prompt yang Saya Pakai

```
"Buatkan project React JS + Vite baru khusus tugas SKL Rekayasa Perangkat Lunak.
TEMA: Weather Dashboard / Dashboard Cuaca Modern.
Gunakan: React JS, Vite, CSS Modules, react-router-dom, react-icons, framer-motion
Jangan gunakan Tailwind atau Bootstrap."
```

---

## 3. Log Problem Solving

### Problem 1: CSS Modules Gak Kebaca dengan Benar

**Gejala:** Waktu pertama kali coba import CSS Modules, styling gak ke-apply sama sekali.

**Penyebab:** Saya lupa kalo file harus pake format `.module.css` biar Vite bisa mindahinnya sebagai CSS Modules.

**Solusi:** Ganti nama file dari `Header.css` jadi `Header.module.css` dan pake import styles dengan benar.

```jsx
// Yang bener:
import styles from "./Header.module.css";
<div className={styles.header}>

// Yang salah:
import "./Header.css";
<div className="header">
```

### Problem 2: Sidebar Gak Nutup di Mobile

**Gejala:** Sidebar tampil terus di mobile meskipun hamburger udah di-klik.

**Penyebab:** State menuOpen gak di-reset pas pindah halaman.

**Solusi:** Saya nambahin event onClick di NavLink buat nutup sidebar pake `onMenuToggle`.

### Problem 3: Filter Cuaca Gak Berfungsi

**Gejala:** Waktu milih filter "Cerah", kota yang cuacanya "Cerah Berawan" gak muncul.

**Penyebab:** Fungsi filter pake `includes` dengan string "Cerah", tapi data ada yang "Cerah Berawan".

**Solusi:** Saya update logic filternya biar lebih fleksibel pake `toLowerCase()` dan `includes`.

```jsx
const matchFilter =
  !filterWeather ||
  city.weather.toLowerCase().includes(filterWeather.toLowerCase());
```

### Problem 4: Animasi Framer Motion Gak Jalan

**Gejala:** Komponen muncul tanpa animasi, langsung nongol aja.

**Penyebab:** Saya lupa nambahin props `initial` dan `animate` di komponen motion.

**Solusi:** Nambahin konfigurasi animasi yang lengkap:

```jsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4, delay: index * 0.08 }}
>
```

### Problem 5: NPM Script Execution Policy Error

**Gejala:** PowerShell muncul error "running scripts is disabled on this system" pas jalanin npm.

**Penyebab:** Execution policy PowerShell yang ngeblok script.

**Solusi:** Pake `cmd /c` buat jalanin command npm dari cmd langsung, bukan dari PowerShell.

---

## 4. Refleksi Pribadi

### Pengalaman Belajar

Selama ngerjain project ini, gue belajar banyak banget tentang React JS dan modern web development. Awalnya agak bingung sama konsep CSS Modules, tapi setelah nyoba langsung jadi paham kenapa ini penting — biar styling gak bentrok antar komponen.

### Tentang CSS Modules

CSS Modules itu keren banget karena:
- Nama class otomatis jadi unik
- Gak perlu mikirin nama class bakal bentrok atau enggak
- Kode lebih terstruktur dan rapi
- Scaling lebih gampang buat project besar

Dulu pas pake CSS biasa, gue sering pusing mikirin nama class. Pake BEM naming convention juga kadang repot. CSS Modules solve masalah ini dengan cara yang elegant.

### Tentang Reusable Component

Konsep reusable component ini bener-bener ngebantu. Contohnya WeatherCard — cukup bikin satu komponen, tinggal passing data yang beda-beda, muncul deh kartu cuaca yang berbeda. Ini ngajarin gue pentingnya **separation of concerns** dan **DRY principle**.

### Tentang Data Statis Lokal

Karena project ini pake data statis lokal, gue jadi lebih fokus ngembangin UI tanpa perlu pusing sama API fetching. Ini approach yang bagus buat belajar karena kita bisa konsentrasi ke frontend dulu. Ke depannya kalo mau real, tinggal ganti data statisnya pake fetch dari API beneran.

### Tantangan Terbesar

Tantangan terbesar menurut gue adalah responsive design. Bikin layout yang keliatan bagus di desktop, tablet, dan HP itu susah-susah gampang. Harus pake media queries, flexible grids, dan testing di berbagai ukuran layar.

### Kesimpulan

Project ini ngajarin gue banyak hal:
1. Cara setup project React pake Vite
2. Implementasi CSS Modules yang proper
3. Bikin reusable component
4. Routing pake React Router DOM
5. Animasi pake Framer Motion
6. Responsive design
7. Pentingnya struktur folder yang rapi

Overall, ini project yang seru dan nambah banget skill Frontend Development gue. Ke depannya pengen nambahin dark mode toggle, weather chart, dan real API integration biar lebih mantep.

---

*"Vibe coding is about flow state — coding with the help of AI to build things faster while learning along the way."*
