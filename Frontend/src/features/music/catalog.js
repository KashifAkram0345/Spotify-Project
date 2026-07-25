export const songs = [
  { id: "s1", title: "Midnight Circuit", artist: "Nova Vale", album: "After Hours", duration: "3:42", plays: "8.4M", cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: "s2", title: "Green Room", artist: "The Vectors", album: "Livewire", duration: "4:08", plays: "5.1M", cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=600&q=80", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: "s3", title: "Glass Avenue", artist: "Mira Sol", album: "Refractions", duration: "2:58", plays: "3.9M", cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=80", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  { id: "s4", title: "Low Orbit", artist: "Kaito", album: "Signals", duration: "3:25", plays: "6.8M", cover: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { id: "s5", title: "Velvet Static", artist: "June Harbor", album: "Soft Noise", duration: "3:11", plays: "4.6M", cover: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=600&q=80", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
];

export const playlists = [
  { id: "p1", name: "Premium Focus", description: "Deep work with clean electronic textures.", cover: songs[0].cover, count: 42 },
  { id: "p2", name: "Late Night Drive", description: "Polished synth pop and nocturnal hooks.", cover: songs[3].cover, count: 35 },
  { id: "p3", name: "Fresh Finds", description: "New uploads and sharp independent artists.", cover: songs[2].cover, count: 28 },
];

export const artists = [
  { id: "a1", name: "Nova Vale", followers: "2.1M", image: songs[0].cover, genre: "Electronic" },
  { id: "a2", name: "Mira Sol", followers: "944K", image: songs[2].cover, genre: "Alt Pop" },
  { id: "a3", name: "June Harbor", followers: "631K", image: songs[4].cover, genre: "Indie" },
];

export const stats = [
  { label: "Streams", value: "18.2M" },
  { label: "Listeners", value: "642K" },
  { label: "Revenue", value: "$42.8K" },
  { label: "Uploads", value: "128" },
];
