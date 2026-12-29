import { useCallback, useEffect, useState } from "react";
import { HiOutlineChartBar, HiOutlineLogout, HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import Field from "../components/Field";
import { brand } from "../data/content";
import { useTheme } from "../hooks/useTheme";
import { api } from "../lib/api";
import CollectionEditor from "./CollectionEditor";
import { COLLECTIONS } from "./collections";
import Messages from "./Messages";

// Opens the Analytics page of the Vercel project. The default link lets you pick the project;
// set VITE_ANALYTICS_URL to its exact address to skip that step.
const ANALYTICS_URL =
  import.meta.env.VITE_ANALYTICS_URL || "https://vercel.com/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fanalytics&title=Open+Web+Analytics";

const SESSION_KEY = "armup-admin-key"; // sessionStorage: forgotten when the tab closes

export default function AdminApp() {
  const [theme, toggleTheme] = useTheme();
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem(SESSION_KEY) || "");
  const [data, setData] = useState(null); // { leads, content } once signed in
  const [tab, setTab] = useState("members");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(adminKey));

  const signOut = useCallback((message = "") => {
    sessionStorage.removeItem(SESSION_KEY);
    setAdminKey("");
    setData(null);
    setError(message);
  }, []);

  const signIn = useCallback(async (key) => {
    setLoading(true);
    setError("");
    try {
      // the leads request is what proves the key is right
      const { leads } = await api("/api/leads", { adminKey: key });
      const { content } = await api("/api/content");
      sessionStorage.setItem(SESSION_KEY, key);
      setAdminKey(key);
      setData({ leads, content });
    } catch (err) {
      if (err.status === 401) sessionStorage.removeItem(SESSION_KEY);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    document.title = `Admin | ${brand.name}`;
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.append(robots);
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) signIn(saved);
    return () => robots.remove();
  }, [signIn]);

  const collection = COLLECTIONS.find((item) => item.key === tab);

  return (
    <div className="aurora-dots min-h-svh">
      <header className="border-b border-line">
        <div className="shell flex h-16 items-center justify-between">
          <p className="text-[17px] font-semibold tracking-tight">
            {brand.name} <span className="font-normal text-muted">Admin</span>
          </p>
          <div className="flex items-center gap-2">
            {data && (
              <a
                href={ANALYTICS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Analytics (opens Vercel in a new tab)"
                className="btn btn-glass !px-3 !py-2 !text-sm sm:!px-4"
              >
                <HiOutlineChartBar className="text-lg" aria-hidden="true" />
                <span className="hidden sm:inline">Analytics</span>
              </a>
            )}
            <a href="/" className="whitespace-nowrap px-2 text-sm text-muted transition-colors hover:text-ink">View site</a>
            <button type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`} className="chip-round !h-10 !w-10">
              {theme === "light" ? <HiOutlineMoon /> : <HiOutlineSun />}
            </button>
            {data && (
              <button type="button" onClick={() => signOut()} aria-label="Sign out" title="Sign out" className="chip-round !h-10 !w-10">
                <HiOutlineLogout />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="shell py-10">
        {!data ? (
          <SignIn onSubmit={signIn} loading={loading} error={error} />
        ) : (
          <>
            <nav aria-label="Admin sections" className="mb-8 flex flex-wrap gap-2">
              {[...COLLECTIONS, { key: "messages", label: "Messages" }].map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  aria-current={tab === key ? "page" : undefined}
                  className={`btn !px-5 !py-2.5 ${tab === key ? "btn-primary" : "btn-glass"}`}
                >
                  {label}
                  <span className="font-mono text-xs opacity-80">{(data.content[key] || data.leads).length}</span>
                </button>
              ))}
            </nav>
            {collection ? (
              <CollectionEditor
                key={tab}
                collection={collection}
                items={data.content[tab]}
                adminKey={adminKey}
                onChange={(items) => setData((prev) => ({ ...prev, content: { ...prev.content, [tab]: items } }))}
                onUnauthorized={signOut}
              />
            ) : (
              <Messages leads={data.leads} />
            )}
          </>
        )}
      </main>
    </div>
  );
}

function SignIn({ onSubmit, loading, error }) {
  const [key, setKey] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (key.trim()) onSubmit(key.trim());
      }}
      className="glass mx-auto mt-[10vh] max-w-md space-y-5 rounded-panel p-7 sm:p-8"
    >
      <h1 className="text-2xl font-semibold tracking-tight">Sign in to manage the site</h1>
      <Field
        label="Admin key"
        name="adminKey"
        type="password"
        required
        autoComplete="current-password"
        value={key}
        onChange={(e) => setKey(e.target.value)}
        error={error}
        hint="The ADMIN_KEY value from backend/.env"
      />
      <button type="submit" disabled={loading} className="btn btn-primary w-full">
        {loading ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
