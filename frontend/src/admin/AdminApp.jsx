import { useCallback, useEffect, useState } from "react";
import { HiOutlineChartBar, HiOutlineLogout, HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import Field from "../components/Field";
import { brand } from "../data/content";
import { useTheme } from "../hooks/useTheme";
import { api } from "../lib/api";
import Analytics from "./Analytics";
import CollectionEditor from "./CollectionEditor";
import { COLLECTIONS } from "./collections";
import Messages from "./Messages";

const TABS = [...COLLECTIONS, { key: "messages", label: "Messages" }];
const tabFromUrl = () => {
  const key = window.location.hash.slice(1);
  return key === "analytics" || TABS.some((tab) => tab.key === key) ? key : "members";
};

const SESSION_KEY = "armup-admin-key"; // sessionStorage: forgotten when the tab closes

export default function AdminApp() {
  const [theme, toggleTheme] = useTheme();
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem(SESSION_KEY) || "");
  const [data, setData] = useState(null); // { leads, content } once signed in
  const [tab, setTab] = useState(tabFromUrl); // kept in the URL, so /admin#analytics can be bookmarked
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(adminKey));

  useEffect(() => {
    const onHashChange = () => setTab(tabFromUrl());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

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
                href="#analytics"
                aria-label="Analytics"
                aria-current={tab === "analytics" ? "page" : undefined}
                className={`btn !px-3 !py-2 !text-sm sm:!px-4 ${tab === "analytics" ? "btn-primary" : "btn-glass"}`}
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
              {TABS.map(({ key, label }) => (
                <a
                  key={key}
                  href={`#${key}`}
                  aria-current={tab === key ? "page" : undefined}
                  className={`btn !px-5 !py-2.5 ${tab === key ? "btn-primary" : "btn-glass"}`}
                >
                  {label}
                  <span className="font-mono text-xs opacity-80">{(data.content[key] || data.leads).length}</span>
                </a>
              ))}
            </nav>
            {tab === "analytics" && <Analytics adminKey={adminKey} onUnauthorized={signOut} />}
            {tab === "messages" && <Messages leads={data.leads} />}
            {collection && (
              <CollectionEditor
                key={tab}
                collection={collection}
                items={data.content[tab]}
                adminKey={adminKey}
                onChange={(items) => setData((prev) => ({ ...prev, content: { ...prev.content, [tab]: items } }))}
                onUnauthorized={signOut}
              />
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
