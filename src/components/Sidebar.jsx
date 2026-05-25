import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiHome,
  HiChartBar,
  HiInformationCircle,
} from "react-icons/hi";
import styles from "./Sidebar.module.css";

function Sidebar({ isOpen }) {
  const links = [
    { to: "/", label: "Home", icon: <HiHome /> },
    { to: "/dashboard", label: "Dashboard", icon: <HiChartBar /> },
    { to: "/about", label: "About", icon: <HiInformationCircle /> },
  ];

  return (
    <motion.aside
      className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ""}`}
      initial={{ x: -260 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <span className={styles.sidebarTitle}>Menu Navigasi</span>

      <nav className={styles.sidebarNav}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `${styles.sidebarLink} ${isActive ? styles.sidebarLinkActive : ""}`
            }
          >
            <span className={styles.sidebarIcon}>{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.sidebarFooter}>
        <div className={styles.sidebarFooterIcon}>🌤️</div>
        <p className={styles.sidebarFooterText}>
          Modern Weather Dashboard
          <br />
          v1.0.0
        </p>
      </div>
    </motion.aside>
  );
}

export default Sidebar;
