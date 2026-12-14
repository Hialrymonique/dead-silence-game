import "./Mainmenu.jss";

export default function MainMenu({
  username,
  hasSavedGame,
  onNewGame,
  onLoad,
  onSettings,
  onLogout
}) {
  return (
    <div className="main-menu">

      <header className="menu-header">
        <div className="menu-brand">
          <span className="menu-monogram">DS</span>
          <span>
            DEAD SILENCE<br />
            MYSTERY INVESTIGATION
          </span>
        </div>

        <div className="menu-status">
          <span className="menu-status-light" />
          <span>INVESTIGATION STATUS</span>
          <strong>OPEN</strong>
        </div>
      </header>

      <main className="menu-layout">

        <section className="menu-dossier" aria-labelledby="menu-title">
          <p className="menu-kicker">MYSTERY FILE / DS-001</p>

          <h1 id="menu-title">
            DEAD<br />
            SILENCE
          </h1>

          <p className="menu-subtitle">
            A mysterious death. Three siblings. One hidden truth.
            Every choice brings you closer to solving the case.
          </p>

          <dl className="menu-case-details">
            <div>
              <dt>LOCATION</dt>
              <dd>The Family Mansion</dd>
            </div>

            <div>
              <dt>PLAYER</dt>
              <dd>{username}</dd>
            </div>
          </dl>
        </section>

        <nav className="menu-actions" aria-label="Main menu">

          <p className="menu-actions-heading">
            MAIN MENU
          </p>

          <button
            className="menu-action menu-action-primary"
            onClick={onNewGame}
          >
            <span className="menu-action-number">01</span>
            <span>New Investigation</span>
            <span className="menu-action-arrow" aria-hidden="true">›</span>
          </button>

          <button
            className="menu-action"
            onClick={onLoad}
            disabled={!hasSavedGame}
          >
            <span className="menu-action-number">02</span>
            <span>Load Game</span>
            <span className="menu-action-arrow" aria-hidden="true">›</span>
          </button>

          <button
            className="menu-action"
            onClick={onSettings}
          >
            <span className="menu-action-number">03</span>
            <span>Settings</span>
            <span className="menu-action-arrow" aria-hidden="true">›</span>
          </button>

          <button
            className="menu-action menu-action-logout"
            onClick={onLogout}
          >
            <span className="menu-action-number">04</span>
            <span>Sign Out</span>
            <span className="menu-action-arrow" aria-hidden="true">›</span>
          </button>

        </nav>
      </main>

      <footer className="menu-footer">
        <span>DEAD SILENCE / CONFIDENTIAL</span>
        <span>CASE FILE / DS-001</span>
      </footer>

    </div>
  );
}