import { updateBusinessRequestStatus } from "@/app/portal/actions"
import type { businessRequests } from "@/lib/db/schema"

type RequestRow = typeof businessRequests.$inferSelect

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(value)
}

export function PortalRequests({ requests }: { requests: RequestRow[] }) {
  return (
    <section className="panel card" aria-labelledby="requests-heading">
      <h2 id="requests-heading">Client requests <span className="muted">({requests.length})</span></h2>
      {requests.length === 0 ? (
        <p className="empty-state">New project and meeting requests will appear here.</p>
      ) : (
        <div className="request-list">
          {requests.map((request) => (
            <article className="request-card" key={request.id}>
              <div className="request-meta">
                <span>{request.requestType === "meeting" ? "Meeting request" : "Project request"} · {formatDate(request.createdAt)}</span>
                <span className="status-pill">{request.status}</span>
              </div>
              <h3>{request.customerName}</h3>
              <a className="text-link" href={`mailto:${encodeURIComponent(request.customerEmail)}`}>{request.customerEmail}</a>
              <p><strong>{request.service}</strong></p>
              <p>{request.notes}</p>
              {request.preferredAt && <p><strong>Preferred time:</strong> {formatDate(request.preferredAt)}</p>}
              <form action={updateBusinessRequestStatus}>
                <input type="hidden" name="id" value={request.id} />
                <label className="sr-only" htmlFor={`status-${request.id}`}>Update status for {request.customerName}</label>
                <select id={`status-${request.id}`} name="status" defaultValue={request.status}>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="completed">Completed</option>
                </select>
                <button className="button secondary" type="submit">Save status</button>
              </form>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
