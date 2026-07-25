import { memo } from "react";
import { motion } from "framer-motion";
import styles from "./CardGrid.module.scss";

function CardGrid({ items, type = "playlist" }) {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <motion.article className={styles.card} key={item.id} whileHover={{ y: -4 }}>
          <img src={item.cover || item.image} alt="" loading="lazy" decoding="async" />
          <h3>{item.name || item.title}</h3>
          <p>{item.description || item.genre || item.artist}</p>
          <small>{type === "artist" ? `${item.followers} followers` : `${item.count || item.plays || "New"} tracks`}</small>
        </motion.article>
      ))}
    </div>
  );
}

export default memo(CardGrid);
