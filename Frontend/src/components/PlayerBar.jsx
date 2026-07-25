import { FaBackwardStep, FaDownload, FaForwardStep, FaHeart, FaPause, FaPlay, FaRepeat, FaShareNodes, FaShuffle, FaVolumeHigh } from "react-icons/fa6";
import { usePlayer } from "../context/PlayerContext";
import styles from "./PlayerBar.module.scss";

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remaining}`;
};

export default function PlayerBar() {
  const player = usePlayer();
  return (
    <footer className={styles.player}>
      <div className={styles.track}>
        <img className={player.playing ? styles.spinning : ""} src={player.current.cover} alt="" />
        <div><strong>{player.current.title}</strong><small>{player.current.artist}</small></div>
      </div>
      <div className={styles.controls}>
        <div className={styles.wave} aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className={styles.buttons}>
          <button onClick={() => player.setShuffle(!player.shuffle)} className={player.shuffle ? styles.active : ""} aria-label="Shuffle"><FaShuffle /></button>
          <button onClick={player.previous} aria-label="Previous"><FaBackwardStep /></button>
          <button className={styles.play} onClick={player.togglePlay} aria-label={player.playing ? "Pause" : "Play"}>{player.playing ? <FaPause /> : <FaPlay />}</button>
          <button onClick={player.next} aria-label="Next"><FaForwardStep /></button>
          <button onClick={() => player.setRepeat(!player.repeat)} className={player.repeat ? styles.active : ""} aria-label="Repeat"><FaRepeat /></button>
        </div>
        <div className={styles.seek}>
          <span>{formatTime(player.currentTime)}</span>
          <input type="range" min="0" max={player.duration || 0} value={Math.min(player.currentTime, player.duration || 0)} onChange={(e) => player.seek(Number(e.target.value))} />
          <span>{formatTime(player.duration)}</span>
        </div>
      </div>
      <div className={styles.volume}>
        <button aria-label="Like"><FaHeart /></button>
        <button aria-label="Share"><FaShareNodes /></button>
        <a href={player.current.audioUrl || player.current.uri} download aria-label="Download"><FaDownload /></a>
        <FaVolumeHigh />
        <input type="range" min="0" max="100" value={player.volume} onChange={(e) => player.setVolume(Number(e.target.value))} />
      </div>
    </footer>
  );
}
