/** Illustrative product-UI fragments. No fake names, values or metrics. */

export function DiagramCaption({ children = 'Illustrative example of the system we build' }: { children?: string }) {
  return <p className="caption mt-3">{children}</p>;
}

export function RoutingDiagram({ className = '' }: { className?: string }) {
  return (
    <figure className={className}>
      <div
        className="rounded-[10px] border border-line bg-mist p-5 sm:p-6"
        style={{ aspectRatio: '4 / 3' }}
        data-stagger
      >
        <p className="text-label font-medium text-slate mb-4">Lead routing</p>
        <div className="rounded-[10px] border border-line bg-paper px-4 py-3 title text-[1rem]">
          New lead in
        </div>
        <div className="h-6 w-px bg-line-strong mx-6" aria-hidden="true" />
        <div className="grid grid-cols-3 gap-2 mb-2">
          {['ICP match?', 'Seniority?', 'Territory?'].map((label) => (
            <div key={label} className="rounded-[10px] border border-line bg-paper px-2 py-3 text-center text-label text-ink">
              {label}
            </div>
          ))}
        </div>
        <div className="h-6 w-px bg-line-strong mx-auto" aria-hidden="true" />
        <div className="rounded-[10px] border border-signal bg-paper px-4 py-3 text-center font-semibold text-ink">
          Owner assigned
        </div>
      </div>
      <DiagramCaption />
    </figure>
  );
}

export function PipelineDiagram({ className = '' }: { className?: string }) {
  const stages = ['Subscriber', 'Lead', 'MQL', 'SQL', 'Opportunity', 'Customer'];
  return (
    <figure className={className}>
      <div className="rounded-[10px] border border-line bg-mist p-5 sm:p-6">
        <p className="text-label font-medium text-slate mb-4">Lifecycle stages</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2" data-stagger>
          {stages.map((stage, i) => (
            <div key={stage} className="rounded-[10px] border border-line bg-paper p-3">
              <p className="text-label font-medium text-ink">{stage}</p>
              <div className="mt-3 space-y-1.5" aria-hidden="true">
                <div className="h-1.5 rounded-full bg-line" style={{ width: `${80 - i * 8}%` }} />
                <div className="h-1.5 rounded-full bg-line" style={{ width: `${60 - i * 6}%` }} />
                <div className="h-1.5 rounded-full bg-mist" style={{ width: `${40 - i * 4}%`, background: i === 3 ? 'var(--signal)' : undefined }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <DiagramCaption />
    </figure>
  );
}

export function ReportDiagram({ className = '' }: { className?: string }) {
  const bars = [28, 44, 36, 62, 50, 70];
  return (
    <figure className={className}>
      <div className="rounded-[10px] border border-line bg-mist p-5 sm:p-6" style={{ aspectRatio: '5 / 3' }}>
        <p className="text-label font-medium text-slate mb-4">Source to pipeline</p>
        <div className="flex items-end gap-3 h-32 border-b border-l border-line-strong pl-2 pb-1" aria-hidden="true">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-[6px]"
              style={{
                height: `${h}%`,
                background: i === bars.length - 1 ? 'var(--signal)' : 'var(--line-strong)',
              }}
            />
          ))}
        </div>
      </div>
      <DiagramCaption />
    </figure>
  );
}

export function SystemPreview({
  layers,
  resultTitle,
  resultBody,
  checklist,
}: {
  layers: { title: string; body: string }[];
  resultTitle: string;
  resultBody: string;
  checklist: string[];
}) {
  return (
    <figure>
      {/* Compact mobile visual: one short list, not a 400px stack of cards. */}
      <div className="lg:hidden rounded-[10px] border border-line bg-mist p-4">
        <p className="text-label font-medium text-slate mb-3">What we build</p>
        <ol className="space-y-2">
          {layers.map((layer, i) => (
            <li key={layer.title} className="flex gap-3 items-baseline">
              <span className="text-label font-medium text-slate shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-medium text-ink">{layer.title}</span>
            </li>
          ))}
        </ol>
        <div className="mt-3 rounded-[10px] border border-signal bg-paper px-3 py-3">
          <p className="text-label font-medium text-signal-text">At handover</p>
          <p className="font-semibold text-ink mt-0.5">{resultTitle}</p>
        </div>
      </div>
      <div className="hidden lg:block rounded-[10px] border border-line bg-mist p-5 sm:p-7">
        <p className="text-label font-medium text-slate mb-5">What we build</p>
        <ol className="space-y-3">
          {layers.map((layer, i) => (
            <li key={layer.title} className="rounded-[10px] border border-line bg-paper p-4">
              <p className="text-label font-medium text-slate mb-1">
                {String(i + 1).padStart(2, '0')} {layer.title}
              </p>
              <p className="text-ink">{layer.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-5 rounded-[10px] border border-signal bg-paper p-4">
          <p className="text-label font-medium text-signal-text mb-1">At handover</p>
          <h2 className="title">{resultTitle}</h2>
          <p className="mt-2 text-slate">{resultBody}</p>
        </div>
        <ul className="mt-5 grid sm:grid-cols-2 gap-2">
          {checklist.map((item) => (
            <li key={item} className="text-small text-ink pl-4 relative">
              <span className="absolute left-0 text-signal" aria-hidden="true">
                •
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <DiagramCaption />
    </figure>
  );
}

export function CleanupCompare({ className = '' }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-[10px] border border-line bg-mist p-5">
          <p className="text-label font-medium text-slate mb-3">Before</p>
          <ul className="space-y-2 text-faint text-small">
            <li>lifecycle_stage</li>
            <li>LifecycleStage</li>
            <li>hs_lifecycle_copy</li>
            <li>stage_final_v3</li>
            <li>lead_status_old</li>
          </ul>
        </div>
        <div className="rounded-[10px] border border-line bg-paper p-5">
          <p className="text-label font-medium text-signal-text mb-3">After</p>
          <ul className="space-y-2 text-ink text-small">
            <li>Lifecycle stage</li>
            <li>Lead status</li>
            <li>Deal stage</li>
            <li>Owner</li>
            <li>Source</li>
          </ul>
        </div>
      </div>
      <DiagramCaption />
    </figure>
  );
}
