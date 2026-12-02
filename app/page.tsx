export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <section className="flex w-full max-w-md flex-col items-center gap-8 rounded-2xl border border-border bg-card p-10 text-center">
        <h1 className="text-balance text-2xl font-semibold text-foreground">
          Please enter by clicking this button.
        </h1>
        <a
          href="https://al-islam-md.netlify.app"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-base font-semibold text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Enter
        </a>
      </section>
    </main>
  )
}
