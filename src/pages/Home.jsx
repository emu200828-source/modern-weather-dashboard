import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowRight, HiChartBar } from "react-icons/hi";
import styles from "./Home.module.css";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const features = [
  {
    icon: "🌡️",
    title: "Real-time Temperature",
    desc: "Pantau suhu terkini dari berbagai kota dengan pembaruan data yang akurat.",
  },
  {
    icon: "💧",
    title: "Kelembaban Udara",
    desc: "Informasi lengkap tentang tingkat kelembaban udara di setiap lokasi.",
  },
  {
    icon: "🌬️",
    title: "Kecepatan Angin",
    desc: "Data kecepatan dan arah angin untuk membantu perencanaan aktivitas.",
  },
  {
    icon: "🔍",
    title: "Pencarian Kota",
    desc: "Cari kota favorit Anda dengan cepat menggunakan fitur pencarian.",
  },
  {
    icon: "🎨",
    title: "Modern UI",
    desc: "Tampilan premium dengan glassmorphism effect dan animasi halus.",
  },
  {
    icon: "📱",
    title: "Responsive Design",
    desc: "Tampilan optimal di semua perangkat dari desktop hingga mobile.",
  },
];

function Home() {
  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.gradientOrb1} />
          <div className={styles.gradientOrb2} />
          <div className={styles.gradientOrb3} />
        </div>

        <motion.div
          className={styles.heroContent}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <motion.div className={styles.heroBadge} variants={fadeUp} custom={0}>
            <span>✨</span>
            SKL RPL - Mini Project 3
          </motion.div>

          <motion.h1 className={styles.heroTitle} variants={fadeUp} custom={1}>
            <span className={styles.heroTitleGradient}>Modern</span>{" "}
            Weather Dashboard
          </motion.h1>

          <motion.p className={styles.heroDescription} variants={fadeUp} custom={2}>
            Dashboard cuaca modern dengan tampilan premium. Pantau kondisi cuaca
            dari berbagai kota dengan pengalaman visual yang memukau.
          </motion.p>

          <motion.div className={styles.heroButtons} variants={fadeUp} custom={3}>
            <Link to="/dashboard" className={styles.btnPrimary}>
              <HiChartBar />
              Lihat Dashboard
              <HiArrowRight />
            </Link>
            <Link to="/about" className={styles.btnSecondary}>
              Tentang Project
            </Link>
          </motion.div>

          <motion.div className={styles.statsSection} variants={fadeUp} custom={4}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>10+</div>
              <div className={styles.statLabel}>Kota Terpantau</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>24/7</div>
              <div className={styles.statLabel}>Monitoring</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>100%</div>
              <div className={styles.statLabel}>Data Statis Lokal</div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className={styles.featuresSection}>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Fitur Unggulan
        </motion.h2>
        <motion.p
          className={styles.sectionSubtitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Semua fitur dirancang untuk memberikan pengalaman terbaik
        </motion.p>

        <div className={styles.featuresGrid}>
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className={styles.featureCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDesc}>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
