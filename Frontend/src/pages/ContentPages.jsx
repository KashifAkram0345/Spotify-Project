import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import CardGrid from "../components/CardGrid";
import SongRow from "../components/SongRow";
import { artists, playlists, songs, stats } from "../features/music/catalog";
import { usePlayer } from "../context/PlayerContext";
import styles from "./ContentPages.module.scss";

export function Landing() {
  return (
    <section className={styles.landing}>
      <div className={styles.heroCopy}>
        <span>Studio-grade streaming</span>
        <h1>AuraWave</h1>
        <p>A premium music platform with role-based dashboards, real audio playback, uploaded track support, and a polished dark interface.</p>
        <Link to="/register">Enter the studio</Link>
      </div>
      <div className={styles.heroDeck}>
        {songs.slice(0, 3).map((song) => <img key={song.id} src={song.cover} alt="" />)}
      </div>
    </section>
  );
}

export function Home() {
  return <div><PageHeader eyebrow="Good evening" title="Command your sound" subtitle="Trending sets, latest drops, recommendations, and recently played tracks in one premium workspace." /><Metrics /><CardGrid items={playlists} /><SongList /></div>;
}

export function Search() {
  return <div><PageHeader title="Search" subtitle="Instant frontend search across songs, artists, albums, and playlists." /><input className={styles.search} placeholder="Search music, artists, albums..." /><CardGrid items={[...songs, ...artists, ...playlists]} /></div>;
}

export function Library() {
  return <div><PageHeader title="Your Library" subtitle="Playlists, albums, followed artists, and saved music." /><CardGrid items={playlists} /></div>;
}

export function LikedSongs() {
  return <div><PageHeader title="Liked Songs" subtitle="Your favorite tracks in one place." /><SongList /></div>;
}

export function PlaylistDetails() {
  const { id } = useParams();
  const playlist = playlists.find((item) => item.id === id) || playlists[0];
  return <div><PageHeader eyebrow="Playlist" title={playlist.name} subtitle={playlist.description} /><SongList /></div>;
}

export function AlbumDetails() {
  return <div><PageHeader eyebrow="Album" title="After Hours" subtitle="A full album detail view prepared for backend album APIs." /><SongList /></div>;
}

export function ArtistProfile() {
  const artist = artists[0];
  return <div><PageHeader eyebrow={artist.genre} title={artist.name} subtitle={`${artist.followers} followers`} /><SongList /></div>;
}

export function SongDetails() {
  const song = songs[0];
  const { playSong } = usePlayer();
  return <div><PageHeader eyebrow={song.album} title={song.title} subtitle={`${song.artist} / ${song.duration}`} action={<button onClick={() => playSong(song)}>Play</button>} /><div className={styles.lyrics}>Lyrics placeholder</div></div>;
}

export function Queue() {
  const { queue } = usePlayer();
  return <div><PageHeader title="Queue" subtitle="Up next and playback order." />{queue.map((song, index) => <SongRow key={song.id} song={song} index={index} />)}</div>;
}

export function Profile() {
  return <div><PageHeader title="Profile" subtitle="Current user profile from authenticated session storage." /><Resume /></div>;
}

export function ResumePage() {
  return <div><PageHeader title="Resume" subtitle="A clean printable music profile built from available session data." /><Resume /></div>;
}

export function Settings() {
  return <div><PageHeader title="Settings" subtitle="Playback, account, privacy, and notification preferences." /><div className={styles.panel}><label><input type="checkbox" defaultChecked /> High quality streaming</label><label><input type="checkbox" /> Private session</label></div></div>;
}

export function NotFound() {
  return <div className={styles.center}><h1>404</h1><p>That route is off the setlist.</p><Link to="/home">Go home</Link></div>;
}

export function Forbidden() {
  return <div className={styles.center}><h1>403</h1><p>Your role cannot access this page.</p><Link to="/home">Go home</Link></div>;
}

export function Resume() {
  return <section className={styles.resume}><h2>Downloadable Artist Resume</h2><p>Profile, releases, followers, streams, and highlights are ready to bind when profile APIs exist.</p><div><strong>18.2M</strong><span>Total streams</span><strong>642K</strong><span>Monthly listeners</span></div><button onClick={() => window.print()}>Download PDF</button></section>;
}

function SongList() {
  return <div className={styles.list}>{songs.map((song, index) => <SongRow key={song.id} song={song} index={index} />)}</div>;
}

export function Metrics() {
  return <div className={styles.metrics}>{stats.map((stat) => <article key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></article>)}</div>;
}
