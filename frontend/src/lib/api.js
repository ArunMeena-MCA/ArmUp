export const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";

// Calls the backend and returns its JSON. On failure it throws an Error with:
//   status  - HTTP status (undefined when the server was unreachable)
//   offline - true when the server was unreachable
//   errors  - per-field messages, or {}
export async function api(path, { method = "GET", body, adminKey } = {}) {
  let res;
  let data;
  try {
    res = await fetch(API_BASE + path, {
      method,
      headers: {
        ...(body && { "Content-Type": "application/json" }),
        ...(adminKey && { "x-admin-key": adminKey }),
      },
      body: body && JSON.stringify(body),
    });
    data = await res.json();
  } catch {
    throw Object.assign(new Error("Couldn't reach the server."), { offline: true, errors: {} });
  }
  if (!res.ok || !data.success) {
    throw Object.assign(new Error(data.message || "Something went wrong. Please try again."), {
      status: res.status,
      errors: data.errors || {},
    });
  }
  return data;
}
