import { motion } from "framer-motion";
import { HiDotsVertical } from "react-icons/hi";
import styles from "./WeatherCard.module.css";

function WeatherCard({ data, index = 0 }) {
  return (
    <motion.div
      className={styles.card}
      style={{ background: data.bgColor }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className={styles.cardContent}>
        <div className={styles.cardHeader}>
          <div>
            <h3 className={styles.cityName}>{data.city}</h3>
            <p className={styles.weatherDesc}>{data.description}</p>
          </div>
          <span className={styles.weatherIcon}>{data.icon}</span>
        </div>

        <div className={styles.temperature}>{data.temperature}</div>

        <p className={styles.weatherType}>{data.weather}</p>

        <div className={styles.cardDetails}>
          <span className={styles.detailItem}>
            <span className={styles.detailIcon}>💧</span>
            {data.humidity}
          </span>
          <span className={styles.detailItem}>
            <span className={styles.detailIcon}>🌬️</span>
            {data.wind}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default WeatherCard;
