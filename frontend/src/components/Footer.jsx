import styles from "../style/Footer.module.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© 2026 Metalscatola. Tous droits réservés.</p>
      <div>
        <Link to="/">À propos</Link>
        <Link to="/">Contact</Link>
        <Link to="/">Politique de confidentialité</Link>
      </div>
    </footer>
  );
}