import { motion } from "framer-motion";
import styles from "./About.module.css";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

function About() {
  return (
    <div className={styles.about}>
      <motion.div
        className={styles.aboutHeader}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className={styles.aboutIcon}>🌤️</div>
        <h1 className={styles.aboutTitle}>Tentang Project</h1>
        <p className={styles.aboutSubtitle}>
          Modern Weather Dashboard adalah project dashboard cuaca interaktif
          yang dibuat sebagai tugas mini project 3 SKL Rekayasa Perangkat Lunak.
        </p>
      </motion.div>

      <motion.div
        className={styles.sectionCard}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={0}
      >
        <h2 className={styles.sectionTitle}>
          <span>🎯</span> Tujuan Project
        </h2>
        <p className={styles.sectionText}>
          Project ini dibuat dengan tujuan pembelajaran untuk:
        </p>
        <ul className={styles.bulletList}>
          <li>Latihan membuat dashboard layout yang modern dan responsif</li>
          <li>Memahami dan menerapkan CSS Modules untuk styling terisolasi</li>
          <li>Menerapkan pemisahan komponen yang reusable dan terstruktur</li>
          <li>Menggunakan data statis lokal tanpa fetching API eksternal</li>
          <li>Membangun UI yang responsif di berbagai ukuran layar</li>
          <li>Mengintegrasikan animasi dengan Framer Motion</li>
        </ul>
      </motion.div>

      <motion.div
        className={styles.sectionCard}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={1}
      >
        <h2 className={styles.sectionTitle}>
          <span>🎨</span> Apa itu CSS Modules?
        </h2>
        <p className={styles.sectionText}>
          CSS Modules adalah teknik CSS yang membuat class name menjadi lokal
          dan unik secara otomatis. Setiap file CSS Modules (berakhiran
          .module.css) akan di-scope secara otomatis ke komponen yang
          mengimpornya.
        </p>
        <div className={styles.codeBlock}>
          {/* Contoh CSS Modules */}
          {`// WeatherCard.module.css
.card {
  background: blue;
  color: white;
}

// WeatherCard.jsx
import styles from "./WeatherCard.module.css";

function WeatherCard() {
  return <div className={styles.card}>Hello</div>;
}`}
        </div>
        <p className={styles.sectionText}>
          Keuntungan utama CSS Modules adalah styling yang terisolasi - tidak
          ada bentrok nama class antar komponen, kode lebih terstruktur, dan
          lebih mudah di-maintain.
        </p>
      </motion.div>

      <motion.div
        className={styles.sectionCard}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={2}
      >
        <h2 className={styles.sectionTitle}>
          <span>🧩</span> Reusable Component
        </h2>
        <p className={styles.sectionText}>
          Reusable component adalah komponen yang bisa digunakan kembali di
          berbagai bagian aplikasi. Dalam project ini, kami menerapkan beberapa
          reusable component:
        </p>
        <ul className={styles.bulletList}>
          <li>
            <strong>WeatherCard</strong> - Komponen kartu cuaca yang bisa
            dipakai untuk menampilkan data kota manapun
          </li>
          <li>
            <strong>Sidebar</strong> - Navigasi sidebar yang konsisten di setiap
            halaman
          </li>
          <li>
            <strong>Header</strong> - Navigation bar dengan routing yang muncul
            di semua halaman
          </li>
          <li>
            <strong>SearchBar</strong> - Komponen pencarian dan filter yang
            fleksibel
          </li>
        </ul>
        <p className={styles.sectionText}>
          Dengan pendekatan ini, kode menjadi lebih DRY (Don't Repeat Yourself),
          mudah diubah, dan konsisten di seluruh aplikasi.
        </p>
      </motion.div>

      <motion.div
        className={styles.sectionCard}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={3}
      >
        <h2 className={styles.sectionTitle}>
          <span>📁</span> Data Statis Lokal
        </h2>
        <p className={styles.sectionText}>
          Semua data cuaca dalam project ini berasal dari file lokal, bukan dari
          API eksternal. Data disimpan dalam file:
        </p>
        <div className={styles.codeBlock}>
          {`// src/data/weatherData.js
const weatherData = [
  {
    id: 1,
    city: "Jakarta",
    temperature: "30°C",
    weather: "Sunny",
    humidity: "70%",
    wind: "10 km/h",
    icon: "☀️"
  },
  // ... 7 kota lainnya
];

export default weatherData;`}
        </div>
        <p className={styles.sectionText}>
          Dengan data statis lokal, kita bisa fokus pada pengembangan UI tanpa
          bergantung pada koneksi internet atau API eksternal. Ini adalah
          pendekatan yang umum digunakan dalam tahap prototyping dan
          development.
        </p>
      </motion.div>

      <motion.div
        className={styles.sectionCard}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={4}
      >
        <h2 className={styles.sectionTitle}>
          <span>🛠️</span> Tech Stack
        </h2>
        <p className={styles.sectionText}>
          Project ini dibangun menggunakan teknologi modern:
        </p>
        <div className={styles.tagList}>
          <span className={styles.tag}>React JS</span>
          <span className={styles.tag}>Vite</span>
          <span className={styles.tag}>CSS Modules</span>
          <span className={styles.tag}>React Router</span>
          <span className={styles.tag}>React Icons</span>
          <span className={styles.tag}>Framer Motion</span>
          <span className={styles.tag}>JavaScript ES6+</span>
        </div>
      </motion.div>
    </div>
  );
}

export default About;
