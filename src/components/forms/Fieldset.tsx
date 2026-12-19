export function Fieldset({ step, legend, children }: { step: string; legend: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-6 flex w-full items-center gap-4">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest font-serif text-sm text-gold italic">{step}</span>
        <span className="font-serif text-xl text-forest">{legend}</span>
        <span aria-hidden className="h-px flex-1 bg-line" />
      </legend>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}
