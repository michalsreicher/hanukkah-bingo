import { useState, type CSSProperties } from 'react'
import { art } from './art'

function Artwork({ item }: { item: (typeof art)[number] }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span className="grid h-full place-items-center p-2 text-center text-sm">{item.name}</span> :
    <img className="h-full w-full object-contain" src={`${import.meta.env.BASE_URL}art/${item.file}`} alt={item.name} onError={() => setFailed(true)} />
}

function Spark({ className }: { className: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 60 60"><path fill="currentColor" d="M30 0Q33 27 60 30Q33 33 30 60Q27 33 0 30Q27 27 30 0Z"/></svg>
}

export default function App() {
  const [history, setHistory] = useState<number[]>([])
  const [mixing, setMixing] = useState(false)
  const pool = art.map((_, i) => i).filter(i => !history.includes(i))
  const last = history[0]
  const selected = !mixing && last !== undefined
  const stagePool = selected ? [...pool, last].sort((a, b) => a - b) : pool
  const offset = ((history.length - Number(selected)) * 3) % stagePool.length
  const preview = [...stagePool.slice(offset), ...stagePool.slice(0, offset)].slice(0, 3)
  const cards = mixing || selected ? stagePool : preview

  function draw() {
    if (!pool.length) return
    if (mixing) setHistory([pool[Math.floor(Math.random() * pool.length)], ...history])
    setMixing(!mixing)
  }

  return (
    <main dir="rtl" lang="he" className="mx-auto flex min-h-svh max-w-[1800px] flex-col px-[clamp(18px,4vw,72px)] py-5 lg:h-svh lg:py-7">
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-x-6 border-b-2 border-[#18263e] pb-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-[#2f5ea3]">קפה פיזורים במהדורת חג!</div>
          <h1 className="text-[50px] leading-[1.12] font-black tracking-[-.055em]">בינגו חנוכה<span className="text-[#2f5ea3]">!</span></h1>
        </div>
        <div className="flex flex-wrap items-center gap-x-4">
          <button className="min-h-11 cursor-pointer text-sm font-bold underline underline-offset-4" onClick={() => { setHistory([]); setMixing(false) }}>התחלת משחק חדש <span aria-hidden="true" className="mr-1 text-xl">↻</span></button>
          <a href={`${import.meta.env.BASE_URL}hanukkah_bingo_14_boards.pdf`} target="_blank" rel="noreferrer" className="min-h-11 inline-flex items-center text-sm font-bold underline underline-offset-4">הורדת לוחות להדפסה</a>
          <details className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border-2 border-[#18263e] bg-[#fbd553] px-4 text-sm font-extrabold [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">איך משחקים?</span>
              <span className="hidden group-open:inline">הסתרת הוראות</span>
              <span aria-hidden="true" className="group-open:hidden">＋</span>
              <span aria-hidden="true" className="hidden group-open:inline">−</span>
            </summary>
            <section aria-label="הוראות המשחק" className="absolute inset-x-0 top-full mt-5 overflow-y-auto rounded-[24px] border-2 border-[#18263e] bg-[#f7f2e8] p-5 shadow-[0_7px_0_#18263e] sm:p-7 h-[574px] max-h-[546.4px]">
              <h2 className="text-3xl font-black sm:text-4xl">איך מנצחים בבינגו?</h2>
              <p className="mt-2 text-base font-semibold sm:text-lg">סמנו בלוח כל איור שיוצא בהגרלה. סימנתם ארבע משבצות ברצף? קראו ״בינגו!״</p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 h-fit">
                {[
                  { label: 'טור אנכי', line: 'M52 20V116', color: '#93cbe7' },
                  { label: 'שורה אופקית', line: 'M20 52H116', color: '#fbd553' },
                  { label: 'אלכסון', line: 'M20 20L116 116', color: '#efb5c5' },
                ].map(({ label, line, color }) => (
                  <figure key={label} className="flex items-center gap-4 rounded-2xl border-2 border-[#18263e] bg-white p-3 sm:flex-col">
                    <svg aria-hidden="true" viewBox="0 0 136 136" className="w-20 shrink-0 sm:w-full sm:max-w-[176px]">
                      <path d={line} fill="none" stroke={color} strokeWidth="23" strokeLinecap="round" />
                      <path d="M4 4H132V132H4Z M36 4V132 M68 4V132 M100 4V132 M4 36H132 M4 68H132 M4 100H132" fill="none" stroke="#18263e" strokeWidth="2" />
                      <path d={line} fill="none" stroke="#18263e" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    <figcaption className="text-lg font-extrabold">{label}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          </details>
        </div>
      </header>

      <div className="mt-5 grid flex-1 gap-4 lg:min-h-0 lg:grid-cols-[minmax(245px,1fr)_minmax(0,3fr)] lg:grid-rows-[minmax(0,1fr)]">
        <section aria-label="במת ההגרלה" className="stage relative isolate flex min-h-[490px] flex-col items-center overflow-hidden rounded-[24px] border-2 border-[#18263e] bg-[#2f5ea3] px-4 py-5 text-white lg:col-start-2 lg:row-start-1 lg:min-h-0 [&_.raffle-field:has(.mixing)]:overflow-visible">
          <div className="raffle-field relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden" style={{ containerType: 'size' }}>
            <div aria-hidden="true" className="orbit absolute left-1/2 top-1/2 h-[66%] w-[86%] -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-[50%] border border-[#93cbe7]/65" />
            <Spark className="absolute right-[9%] top-[18%] w-[7%] text-[#fbd553]" />
            <Spark className="absolute bottom-[10%] left-[9%] w-[5%] text-[#93cbe7]" />
            <Spark className="absolute left-[15%] top-[13%] w-[4%] text-[#e89ab0]" />
            <div className={`relative grid aspect-square w-[min(48cqw,75cqh,295px)] place-items-center ${mixing ? `mixing ${history.length ? 'returning' : ''}` : ''}`} dir="ltr">
              {(selected ? [...pool.slice(0, 13), last, ...pool.slice(13)] : cards).map(id => {
                const i = cards.indexOf(id)
                const revealed = selected && id === last
                const size = revealed ? 'min(350px, 86cqh, 86cqw)' : '100%'
                return (
                  <div key={id} aria-hidden={selected && id !== last ? true : undefined} style={{ "--lap": `${360 * i / cards.length}deg`, "--orbit-offset": `${-1.55 * i / cards.length}s`, "--orbit-lane": cards.length > 6 ? (i % 3) - 1 : 0, "--orbit-size": cards.length > 12 ? .34 : cards.length > 6 ? .44 : .58, height: size, width: size } as CSSProperties} className={`paper absolute overflow-hidden rounded-[12px] border-2 border-[#18263e] bg-white p-[5%] text-[#18263e] ${revealed ? 'single-card left-1/2 top-1/2 z-[8] -translate-x-1/2 -translate-y-1/2' : 'inset-0'} ${selected ? (revealed ? '' : 'dropped-card') : mixing ? '' : cards.length > 1 ? (i === 0 ? 'left-card' : i === 1 && cards.length === 3 ? 'middle-card' : 'right-card') : 'single-card'}`}>
                    <Artwork item={art[id]} />
                  </div>
                )
              })}
            </div>
          </div>
          <div className="z-10 text-center">
            <h2 aria-live="polite" className="min-h-[1.5em] text-[clamp(25px,3vw,48px)] leading-[1.45] font-black">{mixing ? null : selected ? art[last].name : 'מָה יַעֲלֶה בַּגּוֹרָל?'}</h2>
            <button onClick={draw} disabled={!pool.length} className="mt-1 min-h-14 w-[min(66vw,280px)] cursor-pointer rounded-xl border-2 border-[#18263e] bg-[#fbd553] px-5 py-1 text-[clamp(24px,3vw,39px)] leading-[1.5] font-black text-[#18263e] shadow-[0_5px_0_#18263e] enabled:hover:bg-[#ffe584] enabled:active:translate-y-1 disabled:cursor-default">
              <span aria-hidden="true" className="ml-3 text-[.65em]">{mixing ? '◆' : '↻'}</span>{mixing ? 'בְּחִירָה' : 'עִרְבּוּב'}
            </button>
          </div>
        </section>

        <aside className="flex min-h-0 flex-col gap-4 lg:col-start-1 lg:row-start-1">
          <section className="shrink-0 rounded-[24px] border-2 border-[#18263e] bg-[#93cbe7] p-5">
            <h2 className="text-xl font-extrabold">נותרו בהגרלה</h2>
            <div className="mt-1 flex items-baseline gap-3" aria-live="polite"><strong className="text-[clamp(62px,8vw,112px)] leading-none font-black tabular-nums">{String(pool.length).padStart(2, '0')}</strong><span className="text-lg font-bold">מתוך {art.length}</span></div>
            <div aria-hidden="true" className="mt-4 h-2 overflow-hidden rounded-full border border-[#18263e]"><div className="h-full bg-[#18263e]" style={{ width: `${100 * pool.length / art.length}%` }} /></div>
          </section>
          <section className="flex min-h-0 flex-1 flex-col rounded-[24px] border-2 border-[#18263e] bg-[#fcfcfd] px-5 pt-5 pb-0">
            <h2 className="flex shrink-0 items-center justify-between gap-2 border-b border-[#18263e] pb-3 text-xl font-extrabold">כבר נבחרו <span className="rounded-full bg-[#f1c6d3] px-3 py-1 text-sm tabular-nums">{history.length}</span></h2>
            {history.length ? <ol tabIndex={0} aria-label="היסטוריית ההגרלה" className="mt-3 min-h-0 max-h-[min(38vh,23rem)] space-y-2 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:max-h-none">{history.map(id => <li key={id} className="flex items-center gap-3 border-b border-[#18263e]/20 pb-2 font-bold"><div className="size-12 shrink-0"><Artwork item={art[id]} /></div>{art[id].name}</li>)}</ol> :
              <div className="grid flex-1 place-content-center justify-items-center gap-3 py-7 text-center"><div aria-hidden="true" className="flex gap-2">{art.slice(0, 3).map(item => <span key={item.file} className="grid size-10 place-items-center rounded-lg border border-dashed border-[#2f5ea3] text-[#2f5ea3]">✦</span>)}</div><p className="font-semibold">כאן יופיעו האיורים שנבחרו</p></div>}
          </section>
        </aside>
      </div>
    </main>
  )
}