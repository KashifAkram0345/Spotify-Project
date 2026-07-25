import { useState } from "react";
import PageHeader from "../components/PageHeader";
import CardGrid from "../components/CardGrid";
import SongRow from "../components/SongRow";
import { Metrics } from "./ContentPages";
import { artists, playlists, songs } from "../features/music/catalog";
import { musicService } from "../services/musicService";
import { getApiError } from "../services/api";
import { useToast } from "../context/ToastContext";
import { usePlayer } from "../context/PlayerContext";
import styles from "./Dashboards.module.scss";

export function AdminDashboard() {
  return <Dashboard title="Admin Dashboard" subtitle="Statistics, users, artists, songs, albums, playlists, categories, analytics, search, and pagination controls." admin />;
}

export function UserDashboard() {
  return <Dashboard title="User Dashboard" subtitle="Home feed, trending, latest, recommended, recently played, playlists, profile, and history." />;
}

export function ArtistDashboard() {
  return <Dashboard title="Artist Dashboard" subtitle="Artist profile, uploads, songs, albums, followers, streams, analytics, revenue, and recent uploads." artist />;
}

function Dashboard({ title, subtitle, admin, artist }) {
  return (
    <div>
      <PageHeader title={title} subtitle={subtitle} />
      <Metrics />
      <section className={styles.grid}>
        <Panel title="Songs Management">{songs.map((song, index) => <SongRow key={song.id} song={song} index={index} />)}</Panel>
        <Panel title="Playlists"><CardGrid items={playlists} /></Panel>
        <Panel title={admin ? "Artists Management" : "Followers"}><CardGrid items={artists} type="artist" /></Panel>
        {(artist || admin) && <UploadSong />}
        {admin && <Panel title="Admin Tools"><CapabilityList items={["Edit any song", "Delete any song", "Manage users", "Manage albums", "Manage playlists", "Categories"]} /></Panel>}
        {artist && <Panel title="Artist Tools"><CapabilityList items={["Edit own songs", "Delete own songs", "Create albums", "Upload album cover", "Streams", "Revenue UI"]} /></Panel>}
        {!artist && !admin && <Panel title="Listener Tools"><CapabilityList items={["Like songs", "Create playlists", "Follow artists", "Recently played", "Continue listening"]} /></Panel>}
        {(admin || artist) && <Panel title="Analytics"><div className={styles.chart}><span /><span /><span /><span /></div></Panel>}
      </section>
    </div>
  );
}

function UploadSong() {
  const { notify } = useToast();
  const { addToQueue } = usePlayer();
  const [state, setState] = useState({ title: "", album: "", file: null, message: "" });
  const submit = async (event) => {
    event.preventDefault();
    try {
      const { data } = await musicService.upload(state);
      addToQueue({
        id: data.music.id,
        title: data.music.title,
        artist: "Uploaded track",
        album: state.album || "Single",
        duration: "0:00",
        plays: "New",
        cover: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80",
        audioUrl: data.music.uri,
      });
      setState({ title: "", album: "", file: null, message: "Song uploaded successfully." });
      notify("Song uploaded successfully.", "success");
    } catch (error) {
      const message = getApiError(error);
      setState((value) => ({ ...value, message }));
      notify(message, "error");
    }
  };

  return (
    <Panel title="Upload Song">
      <form className={styles.form} onSubmit={submit}>
        <input placeholder="Song title" value={state.title} onChange={(e) => setState({ ...state, title: e.target.value })} required />
        <input placeholder="Album" value={state.album} onChange={(e) => setState({ ...state, album: e.target.value })} />
        <input type="file" accept="audio/*" onChange={(e) => setState({ ...state, file: e.target.files[0] })} required />
        <button>Upload</button>
        {state.message && <small>{state.message}</small>}
      </form>
    </Panel>
  );
}

function Panel({ title, children }) {
  return <article className={styles.panel}><h2>{title}</h2>{children}</article>;
}

function CapabilityList({ items }) {
  return (
    <div className={styles.capabilities}>
      {items.map((item) => (
        <button type="button" key={item} title="This backend does not expose an API for this action yet.">{item}<span>UI ready</span></button>
      ))}
    </div>
  );
}
