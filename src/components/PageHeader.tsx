type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  lede?: string;
  headingId?: string;
};

export function PageHeader({
  eyebrow,
  title,
  lede,
  headingId,
}: PageHeaderProps) {
  return (
    <header className="max-w-3xl">
      {eyebrow ? (
        <p className="text-sm font-semibold tracking-[0.16em] text-warm uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h1 id={headingId} className={eyebrow ? "mt-3" : undefined}>
        {title}
      </h1>
      {lede ? (
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{lede}</p>
      ) : null}
    </header>
  );
}
