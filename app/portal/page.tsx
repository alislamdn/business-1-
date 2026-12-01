import type { Metadata } from "next"
import { signOutEmployee } from "@/app/auth/actions"
import { InvoiceCreator } from "@/components/invoice-creator"
import { InvoiceHistory } from "@/components/invoice-history"
import { PortalRequests } from "@/components/portal-requests"
import { getEmployeeInvoices, getEmployeeRequests } from "@/app/portal/actions"
import { requireEmployee } from "@/lib/employee"

export const dynamic = "force-dynamic"
export const metadata: Metadata = { title: "Employee portal" }

export default async function PortalPage() {
  const employee = await requireEmployee()
  const [requests, invoices] = await Promise.all([
    getEmployeeRequests(employee.id),
    getEmployeeInvoices(employee.id),
  ])

  return (
    <main className="page wrap">
      <header className="portal-top">
        <div>
          <div className="eyebrow">Al-Islam MD employee portal</div>
          <h1>Good to see you, {employee.name.split(" ")[0]}.</h1>
          <p>Signed in as {employee.email}. Client requests are visible only to verified, approved employees.</p>
        </div>
        <div className="portal-actions">
          <a className="button secondary" href="/request">View customer form</a>
          <form action={signOutEmployee}><button className="button" type="submit">Sign out</button></form>
        </div>
      </header>
      <div className="portal-grid">
        <div className="request-list">
          <PortalRequests requests={requests} />
          <InvoiceHistory invoices={invoices} />
        </div>
        <div className="request-list">
          <InvoiceCreator />
          <aside className="panel card">
            <h2>Quick links</h2>
            <div className="shortcut-list">
              <a className="shortcut" href="/assistant"><span>Open project assistant</span><span aria-hidden="true">↗</span></a>
              <a className="shortcut" href="/pay"><span>Customer payment page</span><span aria-hidden="true">↗</span></a>
              <a className="shortcut" href="/request?kind=meeting"><span>Meeting request form</span><span aria-hidden="true">↗</span></a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
