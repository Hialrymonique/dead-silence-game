import { NavLink } from 'react-router-dom'

const navigation = [
  { to: '/', label: 'Main menu', icon: 'home', end: true },
  { to: '/cases', label: 'Case files', icon: 'cases' },
  { to: '/history', label: 'Case history', icon: 'history' },
  { to: '/leaderboard', label: 'Leaderboard', icon: 'leaderboard' },
  { to: '/profile', label: 'Detective profile', icon: 'profile' },
]

function SidebarIcon({ name }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-7h6v7" /></>,
    cases: <><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 12h7M9 16h7" /></>,
    history: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2M4 5 2 3" /></>,
    leaderboard: <><path d="M7 4h10v4a5 5 0 0 1-10 0zM12 13v5M8 21h8M12 18H8v3M12 18h4v3" /><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4" /></>,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    signIn: <><path d="M10 4H5v16h5M14 8l4 4-4 4M8 12h10" /></>,
    register: <><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 14 0M19 8v8M15 12h8" /></>,
    signOut: <><path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h11" /></>,
  }

  return <svg className="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

export default function Sidebar({
  user,
  signOut,
  collapsed,
  onToggleCollapsed,
  mobileOpen,
  onOpenMobile,
  onCloseMobile,
}) {
  const links = user
    ? navigation
    : [
      { to: '/', label: 'Welcome', icon: 'home', end: true },
      { to: '/login', label: 'Detective Sign In', icon: 'signIn' },
      { to: '/register', label: 'Create Account', icon: 'register' },
      ]

  return (
    <>
      <header className="mobile-header">
        <button className="mobile-menu-button" onClick={onOpenMobile} aria-label="Open navigation menu">
          <span />
          <span />
          <span />
        </button>
        <span className="mobile-brand">DETECTIVE // 47</span>
      </header>
      {mobileOpen && (
        <button
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
        />
      )}
      <aside className={`sidebar${collapsed ? ' is-collapsed' : ''}${mobileOpen ? ' is-open' : ''}`}>
        <div className="sidebar-top">
          <NavLink className="sidebar-brand" to="/" onClick={onCloseMobile}>
            <span className="brand-seal">D</span>
            {!collapsed && <span><strong>DETECTIVE</strong><small>CASE BUREAU</small></span>}
          </NavLink>
          <button
            className="sidebar-collapse-button"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? '›' : '‹'}
          </button>
        </div>

        <p className="sidebar-section-label">{collapsed ? '•••' : 'INVESTIGATION DESK'}</p>
        <nav className="sidebar-navigation" aria-label="Main navigation">
          {links.map(({ to, label, icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onCloseMobile}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
              title={collapsed ? label : undefined}
            >
              <SidebarIcon name={icon} />
              {!collapsed && <span className="sidebar-link-label">{label}</span>}
              <span className="sidebar-active-mark" aria-hidden="true" />
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          {user ? (
            <>
              {collapsed && (
                <span className="sidebar-compact-user" title={user.username}>
                  {user.username?.charAt(0)?.toUpperCase() || 'D'}
                </span>
              )}
              {!collapsed && (
                <div className="sidebar-user">
                  <span className="user-initial">{user.username?.charAt(0)?.toUpperCase() || 'D'}</span>
                  <span><strong>{user.username}</strong><small>FIELD DETECTIVE</small></span>
                </div>
              )}
              <button className="sidebar-signout" onClick={signOut} title={collapsed ? 'Sign out' : undefined}>
                <SidebarIcon name="signOut" />
                {!collapsed && <span>Sign out</span>}
              </button>
            </>
          ) : !collapsed ? (
            <p className="sidebar-note">Every clue tells a story. Follow the evidence.</p>
          ) : null}
        </div>
      </aside>
    </>
  )
}
