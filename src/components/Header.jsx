import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import styles from "./Header.module.css";

function Header({ onMenuToggle, menuOpen }) {
  return (
    <header className={styles.header}>
      <div className={styles.logoSection}>
        <span className={styles.logoIcon}>🌤️</span>
        <span className={styles.logoText}>WeatherDash</span>
      </div>

      <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
          }
          onClick={menuOpen ? onMenuToggle : undefined}
        >
          Home
        </NavLink>
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
          }
          onClick={menuOpen ? onMenuToggle : undefined}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
          }
          onClick={menuOpen ? onMenuToggle : undefined}
        >
          About
        </NavLink>

        <motion.button
          className={styles.themeToggle}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🌓
        </motion.button>
      </nav>

      <button className={styles.hamburger} onClick={onMenuToggle}>
        {menuOpen ? <HiX /> : <HiMenu />}
      </button>
    </header>
  );
}

export default Header;
