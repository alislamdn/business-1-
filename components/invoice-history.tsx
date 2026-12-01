import type { businessInvoices } from "@/lib/db/schema"
import { InvoiceLinkManager } from "@/components/invoice-link-manager"

type InvoiceRow = typeof businessInvoices.$inferSelect

function currency(amountCents: number, code: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: code.toUpperCase() }).format(amountCents / 100)
}

export function InvoiceHistory({ invoices }: { invoices: InvoiceRow[] }) {
  return (
    <section className="panel card" aria-labelledby="invoice-history-heading">
      <h2 id="invoice-history-heading">Your payment links <span className="muted">({invoices.length})</span></h2>
      {invoices.length === 0 ? (
        <p className="empty-state">Payment links you create will be listed here.</p>
      ) : (
        <div className="request-list">
          {invoices.map((invoice) => (
            <article className="request-card" key={invoice.id}>
              <div className="request-meta">
                <span>{new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(invoice.createdAt)}</span>
                <span className="status-pill">{invoice.status}</span>
              </div>
              <h3>{invoice.description}</h3>
              <p>{invoice.customerName} · <a href={`mailto:${encodeURIComponent(invoice.customerEmail)}`}>{invoice.customerEmail}</a></p>
              <p><strong>{currency(invoice.amountCents, invoice.currency)}</strong></p>
              {invoice.status === "open" && <InvoiceLinkManager invoiceId={invoice.id} />}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
