import { memo } from "react";
import { FaHeart, FaPlay } from "react-icons/fa";
import { usePlayer } from "../context/PlayerContext";
import styles from "./SongRow.module.scss";

function SongRow({ song, index }) {
  const { playSong } = usePlayer();
  return (
    <button className={styles.row} onClick={() => playSong(song)}>
      <span className={styles.index}>{index + 1}</span>
      <img src={song.cover} alt="" loading="lazy" decoding="async" />
      <span className={styles.meta}><strong>{song.title}</strong><small>{song.artist}</small></span>
      <span>{song.album}</span>
      <span>{song.plays}</span>
      <span>{song.duration}</span>
      <FaHeart className={styles.heart} />
      <FaPlay />
    </button>
  );
}

export default memo(SongRow);
