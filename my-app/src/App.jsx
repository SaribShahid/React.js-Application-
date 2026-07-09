import { useState, createContext, useContext } from "react";

// ─── DEMO AUTH CONTEXT (in-memory only, no real backend / no localStorage) ───
const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

const DEMO_USERS = {
  user: { username: "ahmed", email: "ahmed@company.com", role: "user", isVerified: true },
  admin: { username: "sarib.floreet", email: "sarib.floreet@company.com", role: "admin", isVerified: true },
};

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);

  // Demo-only: instantly "logs in" as a canned user instead of hitting a real API
  const demoLogin = (role) => {
    setAccessToken("demo-token");
    setUser(DEMO_USERS[role]);
  };

  const logout = () => {
    setAccessToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, accessToken, demoLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&display=swap');

  :root {
    --bg: #f5f4f0;
    --bg2: #eeede8;
    --surface: #ffffff;
    --surface2: #f9f8f5;
    --surface3: #f0efe9;
    --border: #e2e0d8;
    --border-strong: #ccc9bc;
    --ink: #1a1916;
    --ink-2: #3d3b35;
    --ink-3: #6b6860;
    --ink-4: #9c9a93;
    --ink-5: #b8b5ac;
    --accent: #2563eb;
    --accent-light: #dbeafe;
    --accent-dark: #1d4ed8;
    --green: #16a34a;
    --green-light: #dcfce7;
    --red: #dc2626;
    --red-light: #fee2e2;
    --amber: #d97706;
    --amber-light: #fef3c7;
    --radius-sm: 6px;
    --radius: 10px;
    --radius-lg: 14px;
    --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
    --shadow: 0 1px 3px rgba(0,0,0,0.07), 0 4px 16px rgba(0,0,0,0.04);
    --shadow-lg: 0 4px 8px rgba(0,0,0,0.06), 0 12px 40px rgba(0,0,0,0.08);
    --font: 'Geist', -apple-system, sans-serif;
    --mono: 'Geist Mono', monospace;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: var(--bg);
    color: var(--ink);
    font-family: var(--font);
    font-size: 14px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    min-height: 100vh;
  }

  .app-shell { min-height: 100vh; display: flex; flex-direction: column; }

  .nav {
    height: 52px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    position: sticky; top: 0; z-index: 100;
  }
  .nav-left { display: flex; align-items: center; gap: 0; }
  .nav-logo {
    display: flex; align-items: center; gap: 8px;
    font-weight: 600;
    font-size: 14px;
    color: var(--ink);
    letter-spacing: -0.2px;
    padding-right: 20px;
    border-right: 1px solid var(--border);
    margin-right: 4px;
  }
  .nav-logo-icon {
    width: 24px; height: 24px;
    background: var(--ink);
    border-radius: 6px;
    display: flex; align-items: center; justify-content: center;
    color: #fff;
    font-size: 12px;
    font-weight: 700;
  }
  .nav-breadcrumb {
    display: flex; align-items: center; gap: 4px;
    padding-left: 16px;
    font-size: 13px;
    color: var(--ink-4);
  }
  .nav-breadcrumb span { color: var(--ink-2); font-weight: 500; }
  .nav-right { display: flex; align-items: center; gap: 8px; }
  .nav-role-chip {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 99px;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    background: var(--accent-light);
    color: var(--accent);
    border: 1px solid #bfdbfe;
  }
  .nav-role-chip.admin { background: #fef3c7; color: #92400e; border-color: #fde68a; }
  .nav-user {
    display: flex; align-items: center; gap: 8px;
    padding: 4px 10px 4px 4px;
    border-radius: 99px;
    border: 1px solid var(--border);
    background: var(--surface2);
    cursor: pointer;
    transition: background 0.15s;
  }
  .nav-user:hover { background: var(--bg2); }

  .btn {
    font-family: var(--font);
    font-weight: 500;
    font-size: 13px;
    padding: 7px 14px;
    border-radius: var(--radius-sm);
    border: 1px solid transparent;
    cursor: pointer;
    transition: all 0.12s ease;
    display: inline-flex; align-items: center; gap: 6px;
    line-height: 1;
    white-space: nowrap;
  }
  .btn-primary { background: var(--ink); color: #fff; border-color: var(--ink); }
  .btn-primary:hover { background: var(--ink-2); }
  .btn-secondary { background: var(--surface); color: var(--ink-2); border-color: var(--border-strong); box-shadow: var(--shadow-sm); }
  .btn-secondary:hover { background: var(--surface2); }
  .btn-ghost { background: transparent; color: var(--ink-3); border-color: transparent; }
  .btn-ghost:hover { background: var(--surface3); color: var(--ink-2); }
  .btn-danger { background: var(--red-light); color: var(--red); border-color: #fca5a5; }
  .btn-danger:hover { background: #fecaca; }
  .btn-blue { background: var(--accent); color: #fff; border-color: var(--accent); }
  .btn-blue:hover { background: var(--accent-dark); }
  .btn-sm { padding: 5px 10px; font-size: 12px; }
  .btn-lg { padding: 10px 20px; font-size: 14px; font-weight: 600; }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .main { flex: 1; display: flex; }

  .sidebar {
    width: 216px;
    background: var(--surface);
    border-right: 1px solid var(--border);
    padding: 16px 0;
    display: flex;
    flex-direction: column;
    min-height: calc(100vh - 52px);
    flex-shrink: 0;
  }
  .sidebar-section-label {
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.6px;
    color: var(--ink-5);
    padding: 8px 16px 4px;
    text-transform: uppercase;
  }
  .sidebar-item {
    display: flex; align-items: center; gap: 9px;
    padding: 7px 16px;
    font-size: 13.5px;
    font-weight: 500;
    color: var(--ink-3);
    cursor: pointer;
    transition: all 0.12s;
    border: none;
    background: none;
    width: 100%; text-align: left;
    position: relative;
  }
  .sidebar-item:hover { color: var(--ink); background: var(--bg2); }
  .sidebar-item.active { color: var(--ink); background: var(--bg2); font-weight: 600; }
  .sidebar-item.active::before {
    content: ''; position: absolute; left: 0; top: 4px; bottom: 4px;
    width: 3px; background: var(--ink); border-radius: 0 2px 2px 0;
  }
  .sidebar-icon { font-size: 15px; opacity: 0.7; width: 18px; text-align: center; }
  .sidebar-footer { margin-top: auto; padding: 12px 16px; border-top: 1px solid var(--border); }

  .content { flex: 1; padding: 28px 32px; background: var(--bg); min-width: 0; }

  .page-header { margin-bottom: 24px; }
  .page-title { font-size: 18px; font-weight: 700; color: var(--ink); letter-spacing: -0.3px; margin-bottom: 2px; }
  .page-sub { font-size: 13px; color: var(--ink-4); }

  .card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); box-shadow: var(--shadow); }
  .card-header { padding: 16px 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .card-title { font-size: 13.5px; font-weight: 600; color: var(--ink); }
  .card-sub { font-size: 12px; color: var(--ink-4); margin-top: 1px; }
  .card-body { padding: 20px; }
  .card + .card { margin-top: 16px; }

  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .form-group { display: flex; flex-direction: column; gap: 5px; margin-bottom: 14px; }
  .form-label { font-size: 12px; font-weight: 600; color: var(--ink-2); }
  .form-hint { font-size: 11px; color: var(--ink-4); }
  .form-input {
    width: 100%; background: var(--surface); border: 1px solid var(--border-strong);
    border-radius: var(--radius-sm); padding: 8px 11px; color: var(--ink);
    font-family: var(--font); font-size: 13.5px; outline: none; transition: all 0.12s; box-shadow: var(--shadow-sm);
  }
  .form-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }
  .form-input::placeholder { color: var(--ink-5); }
  select.form-input { cursor: pointer; }

  .alert { padding: 10px 14px; border-radius: var(--radius-sm); font-size: 13px; margin-bottom: 16px; display: flex; align-items: flex-start; gap: 8px; border: 1px solid; }
  .alert-error { background: var(--red-light); border-color: #fca5a5; color: #991b1b; }
  .alert-success { background: var(--green-light); border-color: #86efac; color: #166534; }
  .alert-info { background: var(--accent-light); border-color: #93c5fd; color: #1e40af; }
  .alert-icon { flex-shrink: 0; font-size: 14px; }

  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; }
  thead tr { border-bottom: 1px solid var(--border); }
  th { text-align: left; font-size: 11.5px; font-weight: 600; color: var(--ink-4); padding: 10px 16px; white-space: nowrap; letter-spacing: 0.2px; }
  td { padding: 12px 16px; font-size: 13.5px; border-bottom: 1px solid var(--border); vertical-align: middle; }
  tbody tr:last-child td { border-bottom: none; }
  tbody tr:hover td { background: var(--surface2); }

  .badge { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 99px; font-size: 11px; font-weight: 600; letter-spacing: 0.2px; border: 1px solid; }
  .badge::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: currentColor; opacity: 0.7; }
  .badge-admin { background: var(--amber-light); color: #92400e; border-color: #fde68a; }
  .badge-user { background: var(--accent-light); color: #1e40af; border-color: #bfdbfe; }
  .badge-verified { background: var(--green-light); color: #166534; border-color: #86efac; }
  .badge-unverified { background: #f3f4f6; color: var(--ink-3); border-color: var(--border-strong); }

  .stat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 20px; }
  .stat-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 18px 20px; box-shadow: var(--shadow); }
  .stat-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
  .stat-icon { width: 34px; height: 34px; border-radius: 8px; background: var(--surface3); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 16px; }
  .stat-num { font-size: 26px; font-weight: 700; color: var(--ink); letter-spacing: -0.5px; line-height: 1; }
  .stat-label { font-size: 12px; color: var(--ink-4); margin-top: 4px; font-weight: 500; }

  .auth-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--bg); }
  .auth-right { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); display: flex; align-items: center; justify-content: center; padding: 48px 40px; }
  @media (max-width: 480px) {
    .auth-right { padding: 32px 20px; border-radius: 0; border: none; box-shadow: none; width: 100%; }
  }
  .auth-box { width: 100%; max-width: 360px; }
  .auth-box-header { margin-bottom: 28px; }
  .auth-box-title { font-size: 20px; font-weight: 700; color: var(--ink); letter-spacing: -0.3px; margin-bottom: 4px; }
  .auth-box-sub { font-size: 13px; color: var(--ink-4); }
  .auth-tabs { display: flex; gap: 0; background: var(--surface3); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 3px; margin-bottom: 24px; }
  .auth-tab { flex: 1; padding: 7px; text-align: center; font-family: var(--font); font-weight: 600; font-size: 13px; cursor: pointer; border-radius: 4px; transition: all 0.15s; color: var(--ink-4); background: none; border: none; }
  .auth-tab.active { background: var(--surface); color: var(--ink); box-shadow: var(--shadow-sm); }
  .auth-footer { text-align: center; margin-top: 20px; font-size: 12.5px; color: var(--ink-4); }
  .auth-link { color: var(--accent); cursor: pointer; font-weight: 600; background: none; border: none; font-family: inherit; font-size: inherit; }
  .auth-link:hover { text-decoration: underline; }
  .auth-divider { display: flex; align-items: center; gap: 10px; margin: 16px 0; color: var(--ink-5); font-size: 11px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; }
  .auth-divider::before, .auth-divider::after { content: ''; flex: 1; height: 1px; background: var(--border); }

  .demo-banner {
    background: #1e293b; color: #fff; text-align: center;
    font-size: 12.5px; padding: 8px 12px; font-weight: 500;
  }
  .demo-banner button {
    background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.25);
    color: #fff; border-radius: 99px; padding: 3px 12px; font-size: 12px;
    font-weight: 600; cursor: pointer; margin-left: 6px;
  }
  .demo-banner button:hover { background: rgba(255,255,255,0.2); }

  .spinner { width: 14px; height: 14px; border: 1.5px solid rgba(0,0,0,0.15); border-top-color: currentColor; border-radius: 50%; animation: spin 0.6s linear infinite; display: inline-block; }
  @keyframes spin { to { transform: rotate(360deg); } }

  .pagination { display: flex; gap: 4px; align-items: center; margin-top: 16px; justify-content: flex-end; padding: 0 16px 16px; }
  .page-btn { height: 30px; min-width: 30px; border-radius: var(--radius-sm); border: 1px solid var(--border); background: var(--surface); color: var(--ink-3); cursor: pointer; font-family: var(--font); font-weight: 600; font-size: 12px; display: flex; align-items: center; justify-content: center; padding: 0 8px; transition: all 0.1s; box-shadow: var(--shadow-sm); }
  .page-btn:hover { background: var(--surface2); color: var(--ink); }
  .page-btn.active { background: var(--ink); color: #fff; border-color: var(--ink); }

  .toolbar { display: flex; gap: 8px; align-items: center; padding: 16px; border-bottom: 1px solid var(--border); }
  .search-wrap { position: relative; flex: 1; }
  .search-icon { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: var(--ink-4); font-size: 13px; pointer-events: none; }
  .search-input { width: 100%; background: var(--surface2); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 7px 11px 7px 32px; color: var(--ink); font-family: var(--font); font-size: 13px; outline: none; transition: all 0.12s; }
  .search-input:focus { border-color: var(--accent); background: var(--surface); box-shadow: 0 0 0 3px rgba(37,99,235,0.08); }
  .search-input::placeholder { color: var(--ink-5); }

  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; z-index: 200; animation: fadeIn 0.15s ease; }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .modal { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 0; width: 100%; max-width: 400px; box-shadow: var(--shadow-lg); animation: slideUp 0.2s ease; overflow: hidden; }
  @keyframes slideUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .modal-header { padding: 16px 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .modal-title { font-size: 14px; font-weight: 700; color: var(--ink); }
  .modal-body { padding: 20px; }
  .modal-footer { padding: 14px 20px; border-top: 1px solid var(--border); display: flex; gap: 8px; justify-content: flex-end; }

  .avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--ink); display: flex; align-items: center; justify-content: center; font-family: var(--font); font-weight: 700; font-size: 11px; color: #fff; flex-shrink: 0; letter-spacing: 0.5px; }
  .avatar-lg { width: 56px; height: 56px; font-size: 18px; border-radius: 14px; }

  .flex-center { display: flex; align-items: center; }
  .flex-between { display: flex; align-items: center; justify-content: space-between; }
  .gap-8 { gap: 8px; } .gap-12 { gap: 12px; }
  .mt-8 { margin-top: 8px; } .mt-16 { margin-top: 16px; }
  .text-muted { color: var(--ink-4); font-size: 12.5px; }
  .text-sm { font-size: 12.5px; }
  .fw-600 { font-weight: 600; }
  .divider { height: 1px; background: var(--border); margin: 16px 0; }

  .profile-hero { display: flex; align-items: center; gap: 16px; padding-bottom: 20px; margin-bottom: 20px; border-bottom: 1px solid var(--border); }
  .profile-meta h2 { font-size: 16px; font-weight: 700; color: var(--ink); }
  .profile-meta p { font-size: 12.5px; color: var(--ink-4); margin-top: 2px; }
  .profile-meta .badges { display: flex; gap: 6px; margin-top: 8px; }

  .empty { text-align: center; padding: 40px 20px; color: var(--ink-4); }
  .empty-icon { font-size: 28px; margin-bottom: 10px; opacity: 0.5; }

  .user-name { font-weight: 600; font-size: 13.5px; color: var(--ink); }
  .user-email { font-size: 12px; color: var(--ink-4); margin-top: 1px; }

  .inline-link { color: var(--accent); background: none; border: none; font-family: var(--font); font-size: inherit; cursor: pointer; font-weight: 600; padding: 0; }
  .inline-link:hover { text-decoration: underline; }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 99px; }
`;

const initials = (name) => name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "?";

function Alert({ type = "error", msg }) {
  if (!msg) return null;
  const icons = { error: "✕", success: "✓", info: "ℹ" };
  return (
    <div className={`alert alert-${type}`}>
      <span className="alert-icon">{icons[type]}</span>
      <span>{msg}</span>
    </div>
  );
}

function Spinner() { return <span className="spinner" />; }

function Modal({ title, children, footer, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">{title}</div>
          <button className="btn btn-ghost btn-sm" onClick={onClose} style={{ padding: "4px 8px" }}>✕</button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

// ─── AUTH SCREENS (fields work, submit is disabled — this is a visual preview) ──
function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [mode, setMode] = useState("password");
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  if (mode === "otp-verify") return (
    <>
      <Alert type="success" msg="Check your inbox for the OTP code." />
      <div className="form-group">
        <label className="form-label">One-time code</label>
        <input className="form-input" placeholder="6-digit code" style={{ fontFamily: "var(--mono)", letterSpacing: "0.1em" }} />
        <span className="form-hint">Sent to {form.email || "you@company.com"}</span>
      </div>
      <button className="btn btn-primary btn-lg" style={{ width: "100%" }}>Verify & Sign In</button>
      <div className="auth-footer mt-16">
        <button className="inline-link" onClick={() => setMode("password")}>← Back to password</button>
      </div>
    </>
  );

  if (mode === "otp") return (
    <>
      <div className="form-group">
        <label className="form-label">Email address</label>
        <input className="form-input" type="email" placeholder="you@company.com" value={form.email} onChange={e => set("email", e.target.value)} />
      </div>
      <button className="btn btn-primary btn-lg" style={{ width: "100%" }} onClick={() => setMode("otp-verify")}>Send code</button>
      <div className="auth-footer mt-16">
        <button className="inline-link" onClick={() => setMode("password")}>Use password instead</button>
      </div>
    </>
  );

  return (
    <>
      <div className="form-group">
        <label className="form-label">Email address</label>
        <input className="form-input" type="email" placeholder="you@company.com" value={form.email} onChange={e => set("email", e.target.value)} />
      </div>
      <div className="form-group">
        <div className="flex-between" style={{ marginBottom: 5 }}>
          <label className="form-label" style={{ marginBottom: 0 }}>Password</label>
          <button className="inline-link text-sm">Forgot?</button>
        </div>
        <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e => set("password", e.target.value)} />
      </div>
      <button className="btn btn-primary btn-lg" style={{ width: "100%", marginTop: 4 }}>Sign in</button>
      <div className="auth-divider">or</div>
      <button className="btn btn-secondary btn-lg" style={{ width: "100%" }} onClick={() => setMode("otp")}>
        Sign in with email code
      </button>
    </>
  );
}

function RegisterForm() {
  const [role, setRole] = useState("user");
  return (
    <>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Username</label>
          <input className="form-input" placeholder="jsmith" />
        </div>
        <div className="form-group">
          <label className="form-label">Role</label>
          <select className="form-input" value={role} onChange={e => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Work email</label>
        <input className="form-input" type="email" placeholder="you@company.com" />
      </div>
      <div className="form-group">
        <label className="form-label">Password</label>
        <input className="form-input" type="password" placeholder="Min. 8 characters" />
      </div>
      {role === "admin" && (
        <div className="form-group">
          <label className="form-label">Admin provisioning key</label>
          <input className="form-input" type="password" placeholder="Provided by your admin" />
        </div>
      )}
      <button className="btn btn-primary btn-lg" style={{ width: "100%" }}>Create account</button>
    </>
  );
}

function ForgotPasswordForm({ onSwitch }) {
  return (
    <>
      <div className="form-group">
        <label className="form-label">Email address</label>
        <input className="form-input" type="email" placeholder="you@company.com" />
        <span className="form-hint">We'll email you a link to reset your password.</span>
      </div>
      <button className="btn btn-primary btn-lg" style={{ width: "100%" }}>Send reset link</button>
      <div className="auth-footer mt-16">
        <button className="inline-link" onClick={() => onSwitch("login")}>← Back to sign in</button>
      </div>
    </>
  );
}

function AuthPage() {
  const { demoLogin } = useAuth();
  const [screen, setScreen] = useState("login");
  const titles = { login: "Sign in to AuthKit", register: "Create your account", forgot: "Reset your password" };
  const subs = { login: "Enter your credentials to continue.", register: "Fill out the form below to get started.", forgot: "We'll send a recovery link to your inbox." };

  return (
    <div>
      <div className="demo-banner">
        Preview mode — no backend connected. Jump straight to:
        <button onClick={() => demoLogin("user")}>User dashboard</button>
        <button onClick={() => demoLogin("admin")}>Admin dashboard</button>
      </div>
      <div className="auth-page">
        <div className="auth-right">
          <div className="auth-box">
            <div className="auth-box-header">
              <div className="auth-box-title">{titles[screen]}</div>
              <div className="auth-box-sub">{subs[screen]}</div>
            </div>
            {screen !== "forgot" && (
              <div className="auth-tabs">
                <button className={`auth-tab ${screen === "login" ? "active" : ""}`} onClick={() => setScreen("login")}>Sign in</button>
                <button className={`auth-tab ${screen === "register" ? "active" : ""}`} onClick={() => setScreen("register")}>Register</button>
              </div>
            )}
            {screen === "login" && <LoginForm />}
            {screen === "register" && <RegisterForm />}
            {screen === "forgot" && <ForgotPasswordForm onSwitch={setScreen} />}
            {screen !== "forgot" && (
              <div className="auth-footer">
                {screen === "login"
                  ? <>No account? <button className="inline-link" onClick={() => setScreen("register")}>Register</button></>
                  : <>Have an account? <button className="inline-link" onClick={() => setScreen("login")}>Sign in</button></>
                }
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ─────────────────────────────────────────────────────────────────
function Dashboard() {
  const { user } = useAuth();
  const stats = [
    { icon: "🔐", num: user?.role === "admin" ? "Admin" : "User", label: "Access level" },
    { icon: "✉️", num: user?.isVerified ? "Verified" : "Pending", label: "Email status" },
    { icon: "📅", num: "Active", label: "Account status" },
  ];
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Overview</div>
        <div className="page-sub">Welcome back, {user?.username}. Here's your account summary.</div>
      </div>

      <div className="stat-grid">
        {stats.map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-top">
              <div>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
              <div className="stat-icon">{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Account details</div>
            <div className="card-sub">Your current profile information</div>
          </div>
        </div>
        <div className="card-body">
          <div className="flex-center gap-12">
            <div className="avatar avatar-lg">{initials(user?.username)}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{user?.username}</div>
              <div className="text-muted">{user?.email}</div>
              <div className="flex-center gap-8 mt-8">
                <span className={`badge badge-${user?.role}`}>{user?.role}</span>
                <span className={`badge badge-${user?.isVerified ? "verified" : "unverified"}`}>
                  {user?.isVerified ? "Email verified" : "Unverified"}
                </span>
              </div>
            </div>
          </div>
          <div className="divider" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { label: "Username", val: user?.username },
              { label: "Email", val: user?.email },
              { label: "Role", val: user?.role },
              { label: "Verification", val: user?.isVerified ? "Confirmed" : "Pending" },
            ].map(({ label, val }) => (
              <div key={label}>
                <div className="text-sm" style={{ color: "var(--ink-4)", marginBottom: 2 }}>{label}</div>
                <div className="fw-600" style={{ fontSize: 13.5 }}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE ───────────────────────────────────────────────────────────────────
function Profile() {
  const { user } = useAuth();
  const [profileForm, setProfileForm] = useState({ username: user?.username || "", email: user?.email || "" });
  const [pwForm, setPwForm] = useState({ oldPassword: "", newPassword: "" });

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Profile settings</div>
        <div className="page-sub">Manage your personal information and security.</div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Personal information</div>
            <div className="card-sub">Update your name and email address</div>
          </div>
        </div>
        <div className="card-body">
          <div className="profile-hero">
            <div className="avatar avatar-lg">{initials(user?.username)}</div>
            <div className="profile-meta">
              <h2>{user?.username}</h2>
              <p>{user?.email}</p>
              <div className="badges">
                <span className={`badge badge-${user?.role}`}>{user?.role}</span>
                <span className={`badge badge-${user?.isVerified ? "verified" : "unverified"}`}>
                  {user?.isVerified ? "Verified" : "Unverified"}
                </span>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Username</label>
              <input className="form-input" value={profileForm.username} onChange={e => setProfileForm(f => ({ ...f, username: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <input className="form-input" type="email" value={profileForm.email} onChange={e => setProfileForm(f => ({ ...f, email: e.target.value }))} />
            </div>
          </div>
          <button className="btn btn-primary">Save changes</button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Change password</div>
            <div className="card-sub">Use a strong, unique password</div>
          </div>
        </div>
        <div className="card-body">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Current password</label>
              <input className="form-input" type="password" placeholder="••••••••" value={pwForm.oldPassword} onChange={e => setPwForm(f => ({ ...f, oldPassword: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">New password</label>
              <input className="form-input" type="password" placeholder="Min. 8 characters" value={pwForm.newPassword} onChange={e => setPwForm(f => ({ ...f, newPassword: e.target.value }))} />
            </div>
          </div>
          <button className="btn btn-primary">Update password</button>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN (seeded with sample rows since there's no live backend) ─────────────
const SAMPLE_USERS = [
  { _id: "1", username: "ahmed", email: "ahmed@company.com", role: "user", isVerified: true },
  { _id: "2", username: "sarib.floreet", email: "sarib.floreet@company.com", role: "admin", isVerified: true },
  { _id: "3", username: "abdullah", email: "abdullah.sufi@company.com", role: "user", isVerified: false },
  { _id: "4", username: "saim", email: "saim.dolah@company.com", role: "user", isVerified: true },
];

function AdminUsers() {
  const [users, setUsers] = useState(SAMPLE_USERS);
  const [search, setSearch] = useState("");
  const [roleModal, setRoleModal] = useState(null);
  const [newRole, setNewRole] = useState("user");
  const [delModal, setDelModal] = useState(null);

  const filtered = users.filter(u =>
    u.username.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  const deleteUser = () => { setUsers(u => u.filter(x => x._id !== delModal._id)); setDelModal(null); };
  const updateRole = () => { setUsers(u => u.map(x => x._id === roleModal._id ? { ...x, role: newRole } : x)); setRoleModal(null); };

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div>
            <div className="page-title">User management</div>
            <div className="page-sub">View and manage all registered accounts.</div>
          </div>
          <span className="text-muted">{filtered.length} users</span>
        </div>
      </div>

      <div className="card">
        <div className="toolbar">
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input className="search-input" placeholder="Search by name or email…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button className="btn btn-secondary btn-sm">↻ Refresh</button>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>User</th><th>Role</th><th>Verification</th><th style={{ width: 1 }}>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u._id}>
                  <td>
                    <div className="flex-center gap-12">
                      <div className="avatar">{initials(u.username)}</div>
                      <div>
                        <div className="user-name">{u.username}</div>
                        <div className="user-email">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className={`badge badge-${u.role}`}>{u.role}</span></td>
                  <td><span className={`badge badge-${u.isVerified ? "verified" : "unverified"}`}>{u.isVerified ? "Verified" : "Pending"}</span></td>
                  <td>
                    <div className="flex-center gap-8">
                      <button className="btn btn-secondary btn-sm" onClick={() => { setRoleModal(u); setNewRole(u.role); }}>Change role</button>
                      <button className="btn btn-danger btn-sm" onClick={() => setDelModal(u)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={4}><div className="empty"><div className="empty-icon">◎</div><p>No users found matching your search.</p></div></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {roleModal && (
        <Modal
          title={`Change role — ${roleModal.username}`}
          onClose={() => setRoleModal(null)}
          footer={<>
            <button className="btn btn-secondary" onClick={() => setRoleModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={updateRole}>Update role</button>
          </>}
        >
          <div className="form-group">
            <label className="form-label">New role</label>
            <select className="form-input" value={newRole} onChange={e => setNewRole(e.target.value)}>
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
          </div>
        </Modal>
      )}

      {delModal && (
        <Modal
          title="Delete user"
          onClose={() => setDelModal(null)}
          footer={<>
            <button className="btn btn-secondary" onClick={() => setDelModal(null)}>Cancel</button>
            <button className="btn btn-danger" onClick={deleteUser}>Delete user</button>
          </>}
        >
          <p style={{ color: "var(--ink-3)", fontSize: 13.5, lineHeight: 1.6 }}>
            Are you sure you want to permanently delete <strong style={{ color: "var(--ink)" }}>{delModal.username}</strong>?
            This action cannot be undone and all their data will be removed.
          </p>
        </Modal>
      )}
    </div>
  );
}

// ─── APP SHELL ─────────────────────────────────────────────────────────────────
function AppShell() {
  const { user, logout } = useAuth();
  const [page, setPage] = useState("dashboard");

  const navItems = [
    { id: "dashboard", label: "Overview", icon: "⊟", roles: ["user", "admin"] },
    { id: "profile", label: "Profile settings", icon: "◎", roles: ["user", "admin"] },
    { id: "admin-users", label: "Users", icon: "◈", roles: ["admin"] },
  ].filter(n => n.roles.includes(user?.role));

  const pageLabels = { dashboard: "Overview", profile: "Profile", "admin-users": "Users" };
  const pages = { dashboard: <Dashboard />, profile: <Profile />, "admin-users": <AdminUsers /> };

  return (
    <div className="app-shell">
      <nav className="nav">
        <div className="nav-left">
          <div className="nav-logo"><div className="nav-logo-icon">A</div>AuthKit</div>
          <div className="nav-breadcrumb">
            <span>Workspace</span>
            <span style={{ color: "var(--ink-5)" }}>›</span>
            <span>{pageLabels[page]}</span>
          </div>
        </div>
        <div className="nav-right">
          <span className={`nav-role-chip ${user?.role}`}>{user?.role}</span>
          <div className="nav-user">
            <div className="avatar" style={{ width: 26, height: 26, fontSize: 10 }}>{initials(user?.username)}</div>
            <span style={{ fontSize: 13, fontWeight: 500 }}>{user?.username}</span>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={logout}>Sign out</button>
        </div>
      </nav>
      <div className="main">
        <aside className="sidebar">
          <div className="sidebar-section">
            <div className="sidebar-section-label">Menu</div>
            {navItems.map(n => (
              <button key={n.id} className={`sidebar-item ${page === n.id ? "active" : ""}`} onClick={() => setPage(n.id)}>
                <span className="sidebar-icon">{n.icon}</span>{n.label}
              </button>
            ))}
          </div>
          <div className="sidebar-footer">
            <div className="flex-center gap-8">
              <div className="avatar" style={{ width: 28, height: 28, fontSize: 10 }}>{initials(user?.username)}</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ink)" }}>{user?.username}</div>
                <div style={{ fontSize: 11, color: "var(--ink-4)" }}>{user?.email}</div>
              </div>
            </div>
          </div>
        </aside>
        <main className="content">{pages[page]}</main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <style>{styles}</style>
      <Inner />
    </AuthProvider>
  );
}

function Inner() {
  const { accessToken } = useAuth();
  return accessToken ? <AppShell /> : <AuthPage />;
}
