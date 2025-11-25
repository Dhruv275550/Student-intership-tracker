export default function Topbar({ profile }) {
  return (
    <header className="topbar">
      <h1>Dashboard</h1>

      <div className="user-info">
        <span>{profile?.name || "Guest"}</span>

        <div id="user-circle">
          {(profile?.name?.[0] || "?").toUpperCase()}
        </div>
      </div>
    </header>
  );
}
