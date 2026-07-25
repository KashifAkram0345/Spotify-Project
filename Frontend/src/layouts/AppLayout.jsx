import { NavLink, Outlet } from "react-router-dom";
import { FaChartLine, FaCompactDisc, FaGear, FaHeart, FaHouse, FaMagnifyingGlass, FaMusic, FaPlus, FaRegUser, FaUsers } from "react-icons/fa6";
import { useAuth } from "../context/AuthContext";
import PlayerBar from "../components/PlayerBar";
import styles from "./AppLayout.module.scss";

const links = [
  ["/home", "Home", FaHouse],
  ["/search", "Search", FaMagnifyingGlass],
  ["/library", "Library", FaCompactDisc],
  ["/liked", "Liked", FaHeart],
  ["/queue", "Queue", FaMusic],
  ["/profile", "Profile", FaRegUser],
  ["/settings", "Settings", FaGear],
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const dashboardLinks = user
    ? [
        user.role === "user" && ["/dashboard/user", "User", FaUsers],
        user.role === "artist" && ["/dashboard/artist", "Artist", FaPlus],
        user.role === "admin" && ["/dashboard/admin", "Admin", FaChartLine],
      ].filter(Boolean)
    : [];

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <NavLink to="/" className={styles.logo}>Spotify<span>Premium</span></NavLink>
        <nav>{links.map(([to, label, Icon]) => <NavLink key={to} to={to}><Icon />{label}</NavLink>)}</nav>
        {dashboardLinks.length > 0 && (
          <div className={styles.dashboards}>
            {dashboardLinks.map(([to, label, Icon]) => <NavLink key={to} to={to}><Icon />{label}</NavLink>)}
          </div>
        )}
      </aside>
      <main className={styles.main}>
        <div className={styles.topbar}>
          <span>{user ? `${user.username} / ${user.role}` : "Guest preview"}</span>
          {user ? <button onClick={logout}>Logout</button> : <NavLink to="/login">Login</NavLink>}
        </div>
        <Outlet />
      </main>
      <PlayerBar />
    </div>
  );
}
