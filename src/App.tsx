import { useEffect, useState, type FormEvent } from "react";

type CurrentUser = {
  name: string;
  email: string;
  is_account_manager: boolean;
};

async function getCurrentUser(): Promise<CurrentUser | null> {
  const response = await fetch("/api/auth/me", { credentials: "same-origin" });
  if (response.status === 401) return null;
  if (!response.ok) throw new Error("Could not load the signed-in user.");
  return response.json() as Promise<CurrentUser>;
}

export default function App() {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getCurrentUser()
      .then(setUser)
      .catch(() => setError("The local service is unavailable. Try again shortly."))
      .finally(() => setCheckingSession(false));
  }, []);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) {
        setError("Email or password is incorrect.");
        return;
      }
      setUser((await response.json()) as CurrentUser);
    } catch {
      setError("The local service is unavailable. Try again shortly.");
    } finally {
      setSubmitting(false);
    }
  }

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
    setUser(null);
  }

  if (checkingSession) {
    return <main className="loading" aria-live="polite">Checking local session…</main>;
  }

  if (user) {
    return (
      <main className="workspace">
        <header className="topbar">
          <a className="wordmark" href="/">MI<span>.</span></a>
          <div className="topbar-meta">
            <span className="local-indicator"><span />Local workspace</span>
            <button className="text-button" onClick={signOut}>Sign out</button>
          </div>
        </header>
        <section className="welcome-panel" aria-labelledby="welcome-title">
          <p className="eyebrow">INVENTORY OPERATIONS</p>
          <h1 id="welcome-title">Medical Inventory</h1>
          <p className="welcome-copy">Your local workspace is ready.</p>
          <div className="user-strip">
            <div className="avatar" aria-hidden="true">{user.name.slice(0, 1).toUpperCase()}</div>
            <div>
              <strong>{user.name}</strong>
              <p>{user.is_account_manager ? "Account Manager" : "User"} · {user.email}</p>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="login-layout">
      <section className="login-aside" aria-label="Application identity">
        <div className="brand-lockup"><span className="brand-mark">MI</span><span>MEDICAL<br />INVENTORY</span></div>
        <div className="aside-bottom">
          <span className="aside-rule" />
          <p>Equipment and consumables,<br />accounted for.</p>
        </div>
      </section>
      <section className="login-content">
        <div className="login-card">
          <p className="eyebrow">LOCAL WORKSPACE</p>
          <h1>Sign in</h1>
          <p className="form-intro">Use your named User account to continue.</p>
          <form onSubmit={signIn}>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
            {error && <p className="error-message" role="alert">{error}</p>}
            <button className="primary-button" type="submit" disabled={submitting}>
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>
          <p className="local-note"><span />This development instance is available only on this computer.</p>
        </div>
      </section>
    </main>
  );
}