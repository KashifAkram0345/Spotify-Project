import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import { Login, Register, ForgotPassword } from "./pages/AuthPages";
import Skeleton from "./components/Skeleton";
import { AlbumDetails, ArtistProfile, Forbidden, Home, Landing, Library, LikedSongs, NotFound, PlaylistDetails, Profile, Queue, ResumePage, Search, Settings, SongDetails } from "./pages/ContentPages";

const AdminDashboard = lazy(() => import("./pages/Dashboards").then((module) => ({ default: module.AdminDashboard })));
const ArtistDashboard = lazy(() => import("./pages/Dashboards").then((module) => ({ default: module.ArtistDashboard })));
const UserDashboard = lazy(() => import("./pages/Dashboards").then((module) => ({ default: module.UserDashboard })));

export default function App() {
  return (
    <Suspense fallback={<main className="loader"><Skeleton rows={5} /></main>}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/forbidden" element={<Forbidden />} />
        <Route element={<AppLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/library" element={<Library />} />
          <Route path="/liked" element={<LikedSongs />} />
          <Route path="/playlist/:id" element={<PlaylistDetails />} />
          <Route path="/album/:id" element={<AlbumDetails />} />
          <Route path="/artist/:id" element={<ArtistProfile />} />
          <Route path="/song/:id" element={<SongDetails />} />
          <Route path="/queue" element={<Queue />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/settings" element={<Settings />} />
          <Route element={<ProtectedRoute roles={["user", "artist", "admin"]} />}>
            <Route path="/dashboard/user" element={<UserDashboard />} />
          </Route>
          <Route element={<ProtectedRoute roles={["artist", "admin"]} />}>
            <Route path="/dashboard/artist" element={<ArtistDashboard />} />
          </Route>
          <Route element={<ProtectedRoute roles={["admin"]} />}>
            <Route path="/dashboard/admin" element={<AdminDashboard />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
