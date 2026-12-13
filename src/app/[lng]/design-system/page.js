import { languages } from '@/config/locales'
import { notoSansMono } from '@/fonts/base'
import SatelliteMark from '@/components/brand/SatelliteMark'

export async function generateStaticParams() {
  return languages.map((lng) => ({ lng }))
}

const COLORS = [
  { name: 'photobox', className: 'bg-photobox', hex: '#242526' },
  { name: 'photobox-70', className: 'bg-photobox-70', hex: 'rgba(36,37,38,.7)' },
  { name: 'med', className: 'bg-med', hex: '#48494A' },
  { name: 'light', className: 'bg-light', hex: '#ededed' },
  { name: 'light-50', className: 'bg-light-50', hex: 'rgba(237,237,237,.5)' },
]

const WHITE_OVERLAYS = [
  { name: 'white-5', className: 'bg-white-5', hex: 'rgba(255,255,255,.05)' },
  { name: 'white-10', className: 'bg-white-10', hex: 'rgba(255,255,255,.1)' },
  { name: 'white-15', className: 'bg-white-15', hex: 'rgba(255,255,255,.15)' },
  { name: 'white-20', className: 'bg-white-20', hex: 'rgba(255,255,255,.2)' },
  { name: 'white-30', className: 'bg-white-30', hex: 'rgba(255,255,255,.3)' },
  { name: 'white-50', className: 'bg-white-50', hex: 'rgba(255,255,255,.5)' },
  { name: 'white-70', className: 'bg-white-70', hex: 'rgba(255,255,255,.7)' },
  { name: 'white-90', className: 'bg-white-90', hex: 'rgba(255,255,255,.9)' },
]

const BLACK_OVERLAYS = [
  { name: 'black-30', className: 'bg-black-30', hex: 'rgba(0,0,0,.3)' },
  { name: 'black-50', className: 'bg-black-50', hex: 'rgba(0,0,0,.5)' },
  { name: 'black-60', className: 'bg-black-60', hex: 'rgba(0,0,0,.6)' },
]

const SAMPLE = 'Megacities — 大城市 — Großstädte — 12.345.678 — 52.5200° N'

/** Body sample uses the layout font for the current lng — switch locale to check SC. */
const TYPE_SAMPLES = [
  { label: 'body · current locale font', className: '', sample: SAMPLE },
  {
    label: 'mono · Noto Sans Mono',
    className: notoSansMono.className,
    sample: '52.5200° N  ·  3.769.000',
  },
]

function Section({ title, children }) {
  return (
    <section className="mb-[calc(var(--spacing-gutter)*8)]">
      <h2 className="mb-[calc(var(--spacing-gutter)*3)] border-b border-white-10 pb-gutter text-sm uppercase tracking-widest text-white-50">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Swatch({ name, className, hex }) {
  return (
    <div className="flex min-w-0 flex-col gap-gutter">
      <div className={`h-16 w-full border border-white-10 ${className}`} />
      <div className="font-mono text-xs text-white-70">
        <div className="truncate">{name}</div>
        <div className="break-all text-white-50">{hex}</div>
      </div>
    </div>
  )
}

export default async function DesignSystemPage({ params }) {
  const { lng } = await params

  return (
    <main className="mx-auto max-w-5xl p-[calc(var(--spacing-gutter)*4)]">
      <header className="mb-[calc(var(--spacing-gutter)*10)]">
        <p className="font-mono text-xs text-white-50">/{lng}/design-system</p>
        <h1 className="mt-gutter text-3xl text-light">Design tokens</h1>
        <p className="mt-gutter max-w-xl text-light-50">
          Phase 1 reference — colours, overlays, type, spacing, motion from megacities24.
        </p>
        <nav className="mt-[calc(var(--spacing-gutter)*3)] flex gap-[calc(var(--spacing-gutter)*2)] text-sm">
          {languages.map((code) => (
            <a
              key={code}
              href={`/${code}/design-system`}
              className={
                code === lng
                  ? 'text-light underline'
                  : 'text-white-50 hover:text-light transition-colors duration-fast ease-default'
              }
            >
              {code}
            </a>
          ))}
        </nav>
      </header>

      <Section title="Brand">
        <p className="mb-[calc(var(--spacing-gutter)*3)] text-sm text-white-50">
          SatelliteMark — currentColor; shown light on photobox and photobox on light.
        </p>
        <div className="grid gap-[calc(var(--spacing-gutter)*4)] tablet:grid-cols-2">
          <div className="border border-white-10 bg-photobox p-[calc(var(--spacing-gutter)*3)]">
            <div className="mb-gutter font-mono text-xs text-white-50">
              light · #ededed on photobox
            </div>
            <div className="flex flex-wrap items-end gap-[calc(var(--spacing-gutter)*3)] text-light">
              {[16, 32, 64, 128].map((size) => (
                <div key={`light-${size}`} className="flex flex-col items-center gap-gutter">
                  <SatelliteMark size={size} title={`SatelliteMark ${size}px`} />
                  <span className="font-mono text-[10px] text-white-50">{size}px</span>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-white-10 bg-light p-[calc(var(--spacing-gutter)*3)]">
            <div className="mb-gutter font-mono text-xs text-photobox opacity-60">
              photobox · #242526 on light
            </div>
            <div className="flex flex-wrap items-end gap-[calc(var(--spacing-gutter)*3)] text-photobox">
              {[16, 32, 64, 128].map((size) => (
                <div key={`dark-${size}`} className="flex flex-col items-center gap-gutter">
                  <SatelliteMark size={size} title={`SatelliteMark ${size}px`} />
                  <span className="font-mono text-[10px] text-photobox opacity-60">
                    {size}px
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section title="Colours">
        <div className="grid grid-cols-2 gap-[calc(var(--spacing-gutter)*3)] tablet:grid-cols-3 desktop:grid-cols-5">
          {COLORS.map((c) => (
            <Swatch key={c.name} {...c} />
          ))}
        </div>
      </Section>

      <Section title="White overlays">
        <div className="grid grid-cols-2 gap-[calc(var(--spacing-gutter)*3)] mobile:grid-cols-4 desktop:grid-cols-8">
          {WHITE_OVERLAYS.map((c) => (
            <Swatch key={c.name} {...c} />
          ))}
        </div>
        <p className="mt-[calc(var(--spacing-gutter)*2)] font-mono text-xs text-white-50">
          Classes: bg-white-5 … bg-white-90
        </p>
      </Section>

      <Section title="Black overlays">
        <div className="grid grid-cols-3 gap-[calc(var(--spacing-gutter)*3)]">
          {BLACK_OVERLAYS.map((c) => (
            <Swatch key={c.name} {...c} />
          ))}
        </div>
      </Section>

      <Section title="Type samples (font switching)">
        <ul className="flex flex-col gap-[calc(var(--spacing-gutter)*3)]">
          {TYPE_SAMPLES.map((row) => (
            <li
              key={row.label}
              className="border border-white-10 p-[calc(var(--spacing-gutter)*2)]"
            >
              <div className="mb-gutter font-mono text-xs text-white-50">{row.label}</div>
              <p className={`text-lg text-light ${row.className}`}>{row.sample}</p>
            </li>
          ))}
        </ul>
        <p className="mt-[calc(var(--spacing-gutter)*2)] text-sm text-white-50">
          Body font follows <span className="text-light">{lng}</span> via locale →
          fontKey. Switch en / de / zh above to check Noto Sans vs SC (SC loads only on
          zh).
        </p>
      </Section>

      <Section title="Spacing (gutter = 7px)">
        <div className="flex flex-col gap-[calc(var(--spacing-gutter)*2)]">
          {[1, 2, 4, 8].map((mult) => (
            <div key={mult} className="flex items-center gap-[calc(var(--spacing-gutter)*2)]">
              <div
                className="h-[calc(var(--spacing-gutter)*4)] bg-white-20"
                style={{ width: `calc(var(--spacing-gutter) * ${mult})` }}
              />
              <span className="font-mono text-xs text-white-70">
                gutter × {mult} = {7 * mult}px
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Motion">
        <div className="grid gap-[calc(var(--spacing-gutter)*3)] tablet:grid-cols-3">
          {[
            { name: 'fast', duration: 'duration-fast', ms: '0.5s' },
            { name: 'regular', duration: 'duration-regular', ms: '0.75s' },
            { name: 'slow', duration: 'duration-slow', ms: '1s' },
          ].map((m) => (
            <div key={m.name} className="border border-white-10 p-[calc(var(--spacing-gutter)*2)]">
              <div className="mb-[calc(var(--spacing-gutter)*2)] font-mono text-xs text-white-50">
                {m.name} · {m.ms} · ease
              </div>
              <div
                className={`h-10 w-10 bg-light transition-transform ${m.duration} ease-default hover:translate-x-[calc(var(--spacing-gutter)*8)]`}
              />
              <p className="mt-gutter text-xs text-white-50">hover to demo</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Breakpoints">
        <ul className="space-y-gutter font-mono text-sm text-white-70">
          <li>mobile · 481px · mobile:</li>
          <li>tablet · 769px · tablet:</li>
          <li>desktop · 1025px · desktop:</li>
          <li>jumbo · 1201px · jumbo:</li>
        </ul>
        <p className="mt-[calc(var(--spacing-gutter)*2)] text-xs text-white-50">
          Legacy $medium 650px / $large 1000px used in city, skate-city, about, typewriter —
          merge decision deferred.
        </p>
      </Section>
    </main>
  )
}
