import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { songs } from "../features/music/catalog";

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const audioRef = useRef(null);
  const [queue, setQueue] = useState(songs);
  const [current, setCurrent] = useState(songs[0]);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(72);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const playSong = useCallback((song) => {
    setCurrent(song);
    setPlaying(true);
  }, []);

  const step = useCallback((direction) => {
    if (shuffle) {
      playSong(queue[Math.floor(Math.random() * queue.length)]);
      return;
    }
    const index = queue.findIndex((song) => song.id === current.id);
    const nextIndex = (index + direction + queue.length) % queue.length;
    playSong(queue[nextIndex]);
  }, [current.id, playSong, queue, shuffle]);

  const addToQueue = useCallback((song) => {
    setQueue((items) => [song, ...items]);
    playSong(song);
  }, [playSong]);

  const seek = useCallback((value) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = value;
    setCurrentTime(value);
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.play().catch(() => setPlaying(false));
    } else {
      audioRef.current.pause();
    }
  }, [playing, current]);

  const value = useMemo(() => ({
    queue,
    setQueue,
    addToQueue,
    current,
    playing,
    volume,
    shuffle,
    repeat,
    currentTime,
    duration,
    playSong,
    togglePlay: () => setPlaying((value) => !value),
    next: () => step(1),
    previous: () => step(-1),
    seek,
    setVolume,
    setShuffle,
    setRepeat,
  }), [queue, addToQueue, current, playing, volume, shuffle, repeat, currentTime, duration, playSong, step, seek]);

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        src={current.audioUrl || current.uri}
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime || 0)}
        onEnded={() => (repeat ? seek(0) || setPlaying(true) : step(1))}
      />
    </PlayerContext.Provider>
  );
}

export const usePlayer = () => useContext(PlayerContext);
