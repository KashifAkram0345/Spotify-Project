import { motion } from "framer-motion";
import styles from "./PageHeader.module.scss";

export default function PageHeader({ eyebrow, title, subtitle, action }) {
  return (
    <motion.header className={styles.header} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div>
        {eyebrow && <span>{eyebrow}</span>}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </motion.header>
  );
}
