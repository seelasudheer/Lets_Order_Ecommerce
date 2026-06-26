export function PageHeader({ eyebrow, title, children }) {
  return (
    <section className="page-header">
      <p>{eyebrow}</p>
      <h1>{title}</h1>
      {children ? <div className="page-header-copy">{children}</div> : null}
    </section>
  );
}
