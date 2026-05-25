import { HiSearch } from "react-icons/hi";
import { motion } from "framer-motion";
import styles from "./SearchBar.module.css";

function SearchBar({ searchTerm, onSearchChange, filterWeather, onFilterChange }) {
  return (
    <motion.div
      className={styles.searchRow}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.searchWrapper}>
        <HiSearch className={styles.searchIcon} />
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Cari kota..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <select
        className={styles.filterSelect}
        value={filterWeather}
        onChange={(e) => onFilterChange(e.target.value)}
      >
        <option value="">Semua Cuaca</option>
        <option value="Cerah">Cerah ☀️</option>
        <option value="Berawan">Berawan ☁️</option>
        <option value="Hujan">Hujan 🌧️</option>
        <option value="Salju">Salju ❄️</option>
        <option value="Berangin">Berangin 🌬️</option>
        <option value="Berkabut">Berkabut 🌫️</option>
        <option value="Panas">Panas 🔥</option>
      </select>
    </motion.div>
  );
}

export default SearchBar;
