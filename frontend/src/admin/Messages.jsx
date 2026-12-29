// Contact form submissions, newest first
export default function Messages({ leads }) {
  if (leads.length === 0) {
    return <p className="glass rounded-panel p-7">No messages yet. Contact form submissions will show up here.</p>;
  }
  return (
    <ul className="space-y-4">
      {leads.map((lead) => (
        <li key={lead.id} className="glass rounded-panel p-6 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className="text-lg font-semibold tracking-tight">{lead.name}</h2>
            <time dateTime={lead.submittedAt} className="font-mono text-xs text-muted">
              {new Date(lead.submittedAt).toLocaleString()}
            </time>
          </div>
          <p className="mt-1 break-words text-sm text-muted">
            <a href={`mailto:${lead.email}`} className="text-sky hover:underline">{lead.email}</a>
            {[lead.phone, lead.company, lead.projectType].filter(Boolean).map((detail) => `, ${detail}`)}
          </p>
          <p className="mt-4 whitespace-pre-wrap break-words leading-relaxed">{lead.message}</p>
        </li>
      ))}
    </ul>
  );
}
