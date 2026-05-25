import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  HiSun,
  HiCloud,
  HiDotsHorizontal,
} from "react-icons/hi";
import weatherData from "../data/weatherData";
import WeatherCard from "../components/WeatherCard";
import SearchBar from "../components/SearchBar";
import styles from "./Dashboard.module.css";

function Dashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterWeather, setFilterWeather] = useState("");

  const filteredCities = useMemo(() => {
    return weatherData.filter((city) => {
      const matchSearch = city.city
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchFilter =
        !filterWeather ||
        city.weather.toLowerCase().includes(filterWeather.toLowerCase());
      return matchSearch && matchFilter;
    });
  }, [searchTerm, filterWeather]);

  const stats = useMemo(() => {
    const avgTemp =
      weatherData.reduce((acc, city) => {
        const temp = parseInt(city.temperature);
        return acc + (isNaN(temp) ? 0 : temp);
      }, 0) / weatherData.length;

    const avgHumidity =
      weatherData.reduce((acc, city) => {
        const hum = parseInt(city.humidity);
        return acc + (isNaN(hum) ? 0 : hum);
      }, 0) / weatherData.length;

    const totalCities = weatherData.length;
    const sunnyCities = weatherData.filter(
      (c) =>
        c.weather.toLowerCase().includes("cerah") ||
        c.weather.toLowerCase().includes("panas")
    ).length;

    return {
      avgTemp: avgTemp.toFixed(1),
      avgHumidity: avgHumidity.toFixed(0),
      totalCities,
      sunnyCities,
    };
  }, []);

  const todayHighlight = weatherData[0];

  return (
    <div className={styles.dashboard}>
      <motion.div
        className={styles.dashboardHeader}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className={styles.dashboardTitle}>Weather Dashboard</h1>
        <p className={styles.dashboardSubtitle}>
          Pantau kondisi cuaca terkini dari berbagai kota
        </p>
      </motion.div>

      <div className={styles.searchSection}>
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterWeather={filterWeather}
          onFilterChange={setFilterWeather}
        />
      </div>

      <motion.div
        className={styles.statsGrid}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.statIconBlue}`}>
            🌡️
          </div>
          <div className={styles.statInfo}>
            <div className={styles.statLabel}>Rata-rata Suhu</div>
            <div className={styles.statValue}>{stats.avgTemp}°C</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.statIconPurple}`}>
            💧
          </div>
          <div className={styles.statInfo}>
            <div className={styles.statLabel}>Rata-rata Kelembaban</div>
            <div className={styles.statValue}>{stats.avgHumidity}%</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.statIconGreen}`}>
            🏙️
          </div>
          <div className={styles.statInfo}>
            <div className={styles.statLabel}>Total Kota</div>
            <div className={styles.statValue}>{stats.totalCities}</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.statIconOrange}`}>
            ☀️
          </div>
          <div className={styles.statInfo}>
            <div className={styles.statLabel}>Kota Cerah</div>
            <div className={styles.statValue}>{stats.sunnyCities}</div>
          </div>
        </div>
      </motion.div>

      <div className={styles.highlightSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Today's Highlight</h2>
        </div>

        <motion.div
          className={styles.highlightGrid}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div
            className={`${styles.highlightCard} ${styles.highlightCardLarge}`}
          >
            <div className={styles.highlightTitle}>
              <span>📍</span> Kota Pilihan
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <span style={{ fontSize: "56px" }}>{todayHighlight.icon}</span>
              <div>
                <div style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "4px" }}>
                  {todayHighlight.city}
                </div>
                <div className={styles.highlightValue}>
                  {todayHighlight.temperature}
                </div>
                <div className={styles.highlightDesc}>
                  {todayHighlight.weather} - {todayHighlight.description}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.highlightCard}>
            <div className={styles.highlightTitle}>
              <span>💧</span> Humidity
            </div>
            <div className={styles.highlightIcon}>💧</div>
            <div className={styles.highlightValue}>
              {todayHighlight.humidity}
            </div>
            <div className={styles.highlightDesc}>Kelembaban udara saat ini</div>
          </div>

          <div className={styles.highlightCard}>
            <div className={styles.highlightTitle}>
              <span>🌬️</span> Wind Speed
            </div>
            <div className={styles.highlightIcon}>🌬️</div>
            <div className={styles.highlightValue}>
              {todayHighlight.wind}
            </div>
            <div className={styles.highlightDesc}>Kecepatan angin saat ini</div>
          </div>
        </motion.div>
      </div>

      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Semua Kota</h2>
        <span style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
          {filteredCities.length} kota ditemukan
        </span>
      </div>

      {filteredCities.length > 0 ? (
        <div className={styles.weatherGrid}>
          {filteredCities.map((city, index) => (
            <WeatherCard key={city.id} data={city} index={index} />
          ))}
        </div>
      ) : (
        <motion.div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            color: "var(--text-secondary)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
          <p style={{ fontSize: "18px", marginBottom: "8px" }}>
            Kota tidak ditemukan
          </p>
          <p>Coba gunakan kata kunci lain</p>
        </motion.div>
      )}
    </div>
  );
}

export default Dashboard;
