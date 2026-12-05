import type { ReactNode } from 'react';
import { Check, Zap, Database, GitBranch, UserCheck, ListTodo, Mail } from 'lucide-react';

const CAPTION = 'Illustrative example';

export function DiagramCaption({ children = CAPTION }: { children?: string }) {
  return <p className="ui-caption">{children}</p>;
}

function UiWindow({
  title,
  meta,
  dark,
  lift,
  className = '',
  children,
}: {
  title: string;
  meta?: ReactNode;
  dark?: boolean;
  lift?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure className={`ui-window ${dark ? 'ui-window-dark' : ''} ${lift ? 'ui-window-lift' : ''} ${className}`.trim()}>
      <div className="ui-window-header">
        <p className="min-w-0 truncate">{title}</p>
        {meta ? <div className="shrink-0">{meta}</div> : null}
      </div>
      <div className="ui-window-body">{children}</div>
      <DiagramCaption />
    </figure>
  );
}

const BoardList = (
  <div className="ui-seg" aria-hidden="true">
    <span className="is-on">Board</span>
    <span>List</span>
  </div>
);

function DealCard({
  company,
  type,
  owner,
  pill,
  selected,
  className = '',
}: {
  company: string;
  type: string;
  owner: string;
  pill: 'ok' | 'warn' | 'neutral';
  selected?: boolean;
  className?: string;
}) {
  const pillLabel = pill === 'ok' ? 'Next step set' : pill === 'warn' ? 'No next step' : 'Meeting booked';
  const pillClass = pill === 'ok' ? 'pill-ok' : pill === 'warn' ? 'pill-warn' : 'pill-neutral';
  return (
    <div className={`deal-card ${selected ? 'is-selected' : ''} ${className}`.trim()}>
      <p className="deal-name">{company}</p>
      <p className="deal-type">{type}</p>
      <div className="deal-meta">
        <span className="owner-chip" aria-hidden="true">
          {owner.split(',')[0].trim()}
        </span>
        <span className="deal-type">{owner}</span>
        <span className="deal-pill-row">
          <span className={`pill ${pillClass}`}>{pillLabel}</span>
        </span>
      </div>
    </div>
  );
}

function Slot() {
  return <div className="deal-slot" aria-hidden="true" />;
}

/** D1 desktop board + D1m compact mobile stack. */
export function DealBoard({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <UiWindow
        title="Deals"
        meta={
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[var(--text-ui)] font-medium hidden sm:inline text-[color:var(--on-night-muted)]">
              Sales pipeline
            </span>
            {BoardList}
          </div>
        }
        dark
        className="hidden sm:block hero-board-window"
      >
        <div className="relative">
          <div className="routing-toast absolute top-0 right-0 z-10">
            <p className="deal-name">New lead: Priya, Head of Operations, Fabrikam</p>
            <div className="rule">
              <span className="toast-check" aria-hidden="true">✓</span>
              <span>Source: demo request</span>
            </div>
            <div className="rule">
              <span className="toast-check" aria-hidden="true">✓</span>
              <span>Company fit: matches ICP</span>
            </div>
            <div className="rule">
              <span className="toast-check" aria-hidden="true">✓</span>
              <span>Region: UK and Ireland</span>
            </div>
            <p className="toast-routed mt-2 font-semibold" style={{ fontSize: 'var(--text-ui-title)' }}>
              Routed to AE, UK and Ireland
            </p>
          </div>
          <div className="deal-board">
            <div className="deal-col">
              <p className="deal-col-head"><span className="stage-dot" /> New</p>
              <DealCard className="deal-arrive" company="Fabrikam" type="New business" owner="AE, UK and Ireland" pill="ok" selected />
              <DealCard company="Litware" type="Expansion" owner="SDR, Nordics" pill="warn" />
              <Slot />
            </div>
            <div className="deal-col">
              <p className="deal-col-head"><span className="stage-dot" /> Qualified</p>
              <DealCard company="Adventure Works" type="New business" owner="AE, North America" pill="ok" />
              <Slot />
            </div>
            <div className="deal-col">
              <p className="deal-col-head"><span className="stage-dot" /> Meeting booked</p>
              <DealCard className="deal-move" company="Northwind" type="New business" owner="SDR, DACH" pill="neutral" />
              <DealCard company="Contoso" type="Expansion" owner="AE, ANZ" pill="neutral" />
              <Slot />
            </div>
            <div className="deal-col">
              <p className="deal-col-head"><span className="stage-dot" /> Proposal</p>
              <DealCard company="Tailspin" type="New business" owner="SDR, North America" pill="ok" />
              <Slot />
            </div>
          </div>
        </div>
      </UiWindow>

      <UiWindow title="Deals" meta={BoardList} dark className="sm:hidden hero-board-window d1m">
        <div className="routing-toast mx-auto mb-2">
          <p className="deal-name">New lead: Priya, Head of Operations, Fabrikam</p>
          <p className="toast-routed mt-1 font-semibold" style={{ fontSize: 'var(--text-ui-title)' }}>
            Routed to AE, UK and Ireland
          </p>
        </div>
        <DealCard className="deal-arrive" company="Fabrikam" type="New business" owner="AE, UK and Ireland" pill="ok" selected />
        <div className="grid grid-cols-3 gap-1 mt-2" aria-hidden="true">
          {['New', 'Qualified', 'Meeting booked'].map((label, i) => (
            <div
              key={label}
              className="text-center rounded-[6px] px-1 py-2"
              style={{
                fontSize: 'var(--text-ui)',
                fontWeight: 600,
                background: i === 0 ? 'var(--signal-wash)' : 'var(--night-3)',
                color: i === 0 ? 'var(--ink)' : 'var(--on-night-muted)',
                border: i === 0 ? '1px solid var(--signal)' : '1px solid var(--night-line)',
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </UiWindow>
    </div>
  );
}

function FlowNode({
  icon,
  label,
  wash,
}: {
  icon: ReactNode;
  label: string;
  wash?: boolean;
}) {
  return (
    <div
      className="flex items-center gap-2 rounded-[8px] border px-3 py-2.5 w-full max-w-[360px] mx-auto min-w-0"
      style={{
        background: wash ? 'var(--signal-wash)' : 'var(--paper)',
        borderColor: wash ? 'var(--signal)' : 'var(--line-2)',
        boxShadow: 'var(--shadow-card)',
        fontSize: 'var(--text-ui-title)',
        fontWeight: 600,
      }}
    >
      <span className="shrink-0 text-ink">{icon}</span>
      <span className="min-w-0">{label}</span>
    </div>
  );
}

function Connector() {
  return (
    <div className="flow-line mx-auto my-0 h-6 w-0.5 bg-[var(--line-strong)]" aria-hidden="true" />
  );
}

/** D2 Routing workflow */
export function RoutingDiagram({ className = '' }: { className?: string }) {
  const icon = { size: 16, strokeWidth: 1.75, 'aria-hidden': true as const };
  return (
    <div className={className}>
      <UiWindow title="Workflows" lift>
        <div data-stagger>
          <FlowNode wash icon={<Zap {...icon} />} label="Form submitted: demo request" />
          <Connector />
          <FlowNode icon={<Database {...icon} />} label="Enrich company with Clay" />
          <Connector />
          <FlowNode icon={<GitBranch {...icon} />} label="Company fit?" />
          <div className="grid grid-cols-2 gap-3 mt-2 min-w-0">
            <div className="min-w-0">
              <p className="text-center mb-2 font-medium" style={{ fontSize: 'var(--text-ui)', color: 'var(--ok)' }}>
                Yes
              </p>
              <FlowNode icon={<UserCheck {...icon} />} label="Assign owner: AE, UK and Ireland" />
              <Connector />
              <FlowNode icon={<ListTodo {...icon} />} label="Create task: call back today" />
            </div>
            <div className="min-w-0">
              <p className="text-center mb-2 font-medium" style={{ fontSize: 'var(--text-ui)', color: 'var(--slate)' }}>
                No
              </p>
              <FlowNode icon={<Mail {...icon} />} label="Add to nurture list" />
            </div>
          </div>
        </div>
      </UiWindow>
    </div>
  );
}

/** D3 Lifecycle chips + property table */
export function PipelineDiagram({ className = '' }: { className?: string }) {
  const stages = ['Subscriber', 'Lead', 'MQL', 'SQL', 'Opportunity', 'Customer'];
  const rows = [
    { label: 'Lifecycle stage', value: 'SQL' },
    { label: 'Lead status', value: 'Open' },
    { label: 'Deal stage', value: 'Qualified' },
  ];
  return (
    <div className={className}>
      <UiWindow title="Contacts" lift>
        <p className="font-semibold mb-3" style={{ fontSize: 'var(--text-ui-title)' }}>
          Lifecycle
        </p>
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-1.5">
          {stages.map((stage) => (
            <div
              key={stage}
              className="rounded-[6px] px-2 py-2 text-center font-medium min-w-0"
              style={{
                fontSize: 'var(--text-ui)',
                background: stage === 'SQL' ? 'var(--signal-wash)' : 'var(--paper)',
                border: stage === 'SQL' ? '1px solid var(--signal)' : '1px solid var(--line-2)',
                color: 'var(--ink)',
              }}
            >
              {stage}
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-[8px] border border-[var(--line-2)] bg-paper overflow-hidden">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 px-3 py-2 border-t border-[var(--line-2)] first:border-t-0 min-w-0"
            >
              <span className="font-mono text-[13px] text-slate min-w-0">{row.label}</span>
              <span className="pill pill-neutral shrink-0">{row.value}</span>
            </div>
          ))}
        </div>
      </UiWindow>
    </div>
  );
}

/** D4 Dashboard tiles — no axis figures */
export function ReportDiagram({ className = '' }: { className?: string }) {
  const stages = [
    { label: 'New', w: 100 },
    { label: 'Qualified', w: 70, hi: true },
    { label: 'Meeting booked', w: 45 },
    { label: 'Proposal', w: 25 },
  ];
  const sources = [
    { label: 'Inbound', w: 40, color: 'var(--ink)' },
    { label: 'Outbound', w: 28, color: 'rgba(15,27,45,0.7)' },
    { label: 'Referral', w: 18, color: 'rgba(15,27,45,0.45)' },
    { label: 'Events', w: 14, color: 'var(--signal)' },
  ];
  const stale = [
    { company: 'Contoso', pill: 'warn' as const },
    { company: 'Tailspin', pill: 'warn' as const },
    { company: 'Litware', pill: 'warn' as const },
  ];
  return (
    <div className={className}>
      <UiWindow title="Reports" lift>
        <div className="grid grid-cols-2 gap-2 min-w-0" data-reveal>
          <div className="rounded-[8px] border border-[var(--line-2)] bg-paper p-3 min-w-0">
            <p className="font-semibold mb-3" style={{ fontSize: 'var(--text-ui-title)' }}>
              Pipeline by stage
            </p>
            <div className="space-y-2">
              {stages.map((s, i) => (
                <div key={s.label}>
                  <p style={{ fontSize: 'var(--text-ui)', color: 'var(--slate)' }}>{s.label}</p>
                  <div className="mt-1 h-2 rounded-full bg-[var(--mist-2)] overflow-hidden">
                    <div
                      className="bar-grow h-full rounded-full"
                      style={{
                        width: `${s.w}%`,
                        background: s.hi ? 'var(--signal)' : `rgba(15,27,45,${1 - i * 0.2})`,
                        transitionDelay: `${i * 60}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[8px] border border-[var(--line-2)] bg-paper p-3 min-w-0">
            <p className="font-semibold mb-3" style={{ fontSize: 'var(--text-ui-title)' }}>
              Source to pipeline
            </p>
            <div className="h-3 rounded-full overflow-hidden flex mb-3">
              {sources.map((s, i) => (
                <div
                  key={s.label}
                  className="bar-grow h-full"
                  style={{ width: `${s.w}%`, background: s.color, transitionDelay: `${i * 60}ms` }}
                />
              ))}
            </div>
            <ul className="space-y-1">
              {sources.map((s) => (
                <li key={s.label} className="flex items-center gap-2" style={{ fontSize: 'var(--text-ui)' }}>
                  <span className="w-2 h-2 rounded-sm shrink-0" style={{ background: s.color }} />
                  {s.label}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 rounded-[8px] border border-[var(--line-2)] bg-paper p-3 min-w-0">
            <p className="font-semibold mb-2" style={{ fontSize: 'var(--text-ui-title)' }}>
              Deals with no next step
            </p>
            <ul>
              {stale.map((row) => (
                <li key={row.company} className="flex items-center justify-between gap-3 py-1.5 border-t border-[var(--line)] first:border-0">
                  <span className="deal-name">{row.company}</span>
                  <span className="pill pill-warn">No next step</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </UiWindow>
    </div>
  );
}

/** D5 Before / after properties */
export function CleanupCompare({ className = '' }: { className?: string }) {
  const before = [
    { name: 'lifecycle_stage', pill: 'Duplicate' },
    { name: 'LifecycleStage', pill: 'Duplicate' },
    { name: 'hs_lifecycle_copy', pill: 'Duplicate' },
    { name: 'stage_final_v3', pill: 'Duplicate' },
    { name: 'lead_status_old', pill: 'Duplicate' },
  ];
  const after = [
    { name: 'Lifecycle stage', pill: 'In use' },
    { name: 'Lead status', pill: 'In use' },
    { name: 'Deal stage', pill: 'In use' },
    { name: 'Owner', pill: 'In use' },
    { name: 'Source', pill: 'In use' },
  ];
  return (
    <div className={className}>
      <div className="grid md:grid-cols-2 gap-3 min-w-0">
        <UiWindow title="Properties">
          <p className="font-semibold mb-2 text-slate" style={{ fontSize: 'var(--text-ui-title)' }}>
            Before
          </p>
          <ul>
            {before.map((row) => (
              <li key={row.name} className="flex items-center justify-between gap-2 py-1.5 border-t border-[var(--line)] first:border-0 min-w-0">
                <span className="font-mono text-[13px] line-through text-faint min-w-0 truncate">{row.name}</span>
                <span className="pill pill-warn shrink-0">{row.pill}</span>
              </li>
            ))}
          </ul>
        </UiWindow>
        <UiWindow title="Properties" lift>
          <p className="font-semibold mb-2" style={{ fontSize: 'var(--text-ui-title)', color: 'var(--ok)' }}>
            After
          </p>
          <ul>
            {after.map((row) => (
              <li key={row.name} className="flex items-center justify-between gap-2 py-1.5 border-t border-[var(--line)] first:border-0 min-w-0">
                <span className="font-medium text-ink min-w-0 truncate" style={{ fontSize: 'var(--text-ui-title)' }}>{row.name}</span>
                <span className="pill pill-ok shrink-0">{row.pill}</span>
              </li>
            ))}
          </ul>
        </UiWindow>
      </div>
    </div>
  );
}

/** Audit scope checklist window */
export function AuditScope({ className = '' }: { className?: string }) {
  const rows = [
    'CRM structure, lifecycle stages and pipeline',
    'Property architecture and duplicates',
    'Workflow logic and ownership rules',
    'Outbound connection to the CRM',
    'Reporting views the team actually uses',
    'A prioritised fix list after the review',
  ];
  return (
    <div className={className}>
      <UiWindow title="Audit scope" lift>
        <ul>
          {rows.map((row) => (
            <li key={row} className="check-row first:pt-0">
              <Check className="text-[var(--ok)] shrink-0 mt-0.5" size={16} strokeWidth={2} aria-hidden="true" />
              <span>{row}</span>
            </li>
          ))}
        </ul>
      </UiWindow>
    </div>
  );
}

export function ToolLogoStrip({ sentence }: { sentence?: string }) {
  const tools = [
    { name: 'HubSpot', src: '/tool-logos/Hubspot.svg' },
    { name: 'Clay', src: '/tool-logos/Clay.png' },
    { name: 'Apollo', src: '/tool-logos/Apollo.svg' },
    { name: 'Instantly', src: '/tool-logos/Instantly.svg' },
    { name: 'n8n', src: '/tool-logos/N8N.svg' },
  ];
  return (
    <div className="min-w-0">
      <p className="meta text-slate mb-4">Tools we build on</p>
      <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
        {tools.map((tool) => (
          <li key={tool.name} className="tool-logo-wrap">
            <img src={tool.src} alt="" className="tool-logo-mono" width={120} height={24} />
            <img src={tool.src} alt={tool.name} className="tool-logo-color" width={120} height={24} />
          </li>
        ))}
      </ul>
      {sentence ? <p className="meta text-slate mt-4 max-w-[40rem]">{sentence}</p> : null}
    </div>
  );
}

/* Keep old name so existing imports don't break if any remain. */
export function SystemPreview() {
  return <DealBoard />;
}
