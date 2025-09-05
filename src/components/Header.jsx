import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";

const Header = () => (
 <header className={styles.appHeader}>
  <div className={`container ${styles.headerContainer}`}>
   <h1>Filmes Pimenta</h1>
   <nav>
    <NavLink
     to="/"
     end
     className={({ isActive }) =>
      `${styles.navLink} ${isActive ? styles.activeLink : ""}`
     }
    >
     Busca
    </NavLink>
    <NavLink
     to="/favorites"
     className={({ isActive }) =>
      `${styles.navLink} ${isActive ? styles.activeLink : ""}`
     }
    >
     Favoritos
    </NavLink>
   </nav>
  </div>
 </header>
);

export default Header;
