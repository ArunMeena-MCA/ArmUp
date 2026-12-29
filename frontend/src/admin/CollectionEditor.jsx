import { useRef, useState } from "react";
import Field from "../components/Field";
import { api } from "../lib/api";

const toForm = (fields, item) =>
  Object.fromEntries(
    fields.map(({ name, list }) => [name, list ? (item?.[name] || []).join("\n") : item?.[name] || ""])
  );

const toBody = (fields, form) =>
  Object.fromEntries(fields.map(({ name, list }) => [name, list ? form[name].split("\n") : form[name]]));

export default function CollectionEditor({ collection, items, adminKey, onChange, onUnauthorized }) {
  const { key, singular, note, fields, summary } = collection;
  const formRef = useRef(null);
  const [editing, setEditing] = useState(null); // the item being edited, or null when adding
  const [form, setForm] = useState(() => toForm(fields));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ text: "", ok: true });
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(null); // id waiting for a second click on Delete

  function startEdit(item) {
    setEditing(item);
    setForm(toForm(fields, item));
    setErrors({});
    setStatus({ text: "", ok: true });
    formRef.current.scrollIntoView({ block: "nearest" });
    formRef.current.elements[0].focus({ preventScroll: true });
  }

  function handleError(err) {
    if (err.status === 401) return onUnauthorized("Your admin key is no longer valid. Please sign in again.");
    setErrors(err.errors);
    setStatus({ text: err.message, ok: false });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setErrors({});
    try {
      const { item } = await api(`/api/content/${key}${editing ? `/${editing.id}` : ""}`, {
        method: editing ? "PUT" : "POST",
        body: toBody(fields, form),
        adminKey,
      });
      onChange(editing ? items.map((old) => (old.id === item.id ? item : old)) : [...items, item]);
      setStatus({ text: `${item.name} is ${editing ? "updated" : "live on the site"}.`, ok: true });
      setEditing(null);
      setForm(toForm(fields));
    } catch (err) {
      handleError(err);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(item) {
    if (confirming !== item.id) return setConfirming(item.id);
    setConfirming(null);
    setBusy(true);
    try {
      await api(`/api/content/${key}/${item.id}`, { method: "DELETE", adminKey });
      onChange(items.filter((old) => old.id !== item.id));
      if (editing?.id === item.id) {
        setEditing(null);
        setForm(toForm(fields));
      }
      setStatus({ text: `${item.name} was deleted.`, ok: true });
    } catch (err) {
      handleError(err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.1fr]">
      <form ref={formRef} onSubmit={handleSubmit} noValidate className="glass space-y-5 rounded-panel p-6 sm:p-7">
        <h1 className="text-xl font-semibold tracking-tight">{editing ? `Edit ${editing.name}` : `Add a ${singular}`}</h1>
        {fields.map(({ list, ...field }) => (
          <Field
            key={field.name}
            {...field}
            value={form[field.name]}
            error={errors[field.name]}
            onChange={(e) => setForm((prev) => ({ ...prev, [field.name]: e.target.value }))}
          />
        ))}
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={busy} className="btn btn-primary">
            {editing ? "Save changes" : `Add ${singular}`}
          </button>
          {editing && (
            <button
              type="button"
              className="btn btn-glass"
              onClick={() => {
                setEditing(null);
                setForm(toForm(fields));
                setErrors({});
              }}
            >
              Cancel
            </button>
          )}
        </div>
        <p role="status" className={`text-sm ${status.ok ? "text-mint" : "text-danger"}`}>{status.text}</p>
      </form>

      <section className="glass rounded-panel p-6 sm:p-7">
        <p className="leading-relaxed text-muted">{note}</p>
        {items.length === 0 ? (
          <p className="mt-6 border-t border-line pt-6">Nothing here yet. Use the form to add the first {singular}.</p>
        ) : (
          <ul className="mt-5 divide-y divide-line border-t border-line">
            {items.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-4">
                <div className="min-w-0 flex-1 basis-40">
                  <p className="break-words font-medium">{item.name}</p>
                  <p className="truncate text-sm text-muted">{summary(item)}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" disabled={busy} onClick={() => startEdit(item)} aria-label={`Edit ${item.name}`} className="btn btn-glass !px-4 !py-2 !text-sm">
                    Edit
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleDelete(item)}
                    onBlur={() => setConfirming(null)}
                    aria-label={confirming === item.id ? `Confirm deleting ${item.name}` : `Delete ${item.name}`}
                    className="btn btn-glass !px-4 !py-2 !text-sm !text-danger"
                  >
                    {confirming === item.id ? "Delete for good?" : "Delete"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
