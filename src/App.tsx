import { useState } from 'react'

const art = [
  { file: 'coins.png', name: 'דמי חנוכה' },
  { file: 'dreidel.png', name: 'סביבון פ' },
  { file: 'book.png', name: 'סיפור חנוכה' },
]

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
  const cards = selected ? [...pool, last].sort((a, b) => a - b) : pool

  function draw() {
    if (!pool.length) return
    if (mixing) setHistory([pool[Math.floor(Math.random() * pool.length)], ...history])
    setMixing(!mixing)
  }

  return (
    <main dir="rtl" lang="he" className="mx-auto flex min-h-svh max-w-[1800px] flex-col px-[clamp(18px,4vw,72px)] py-5 lg:py-7">
      <header className="flex flex-wrap items-center justify-between gap-x-6 border-b-2 border-[#18263e] pb-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-[#2f5ea3]">קפה פיזורים במהדורת חג!</div>
          <h1 className="text-[clamp(42px,6.5vw,100px)] leading-[1.12] font-black tracking-[-.055em]">בינגו חנוכה<span className="text-[#2f5ea3]">!</span></h1>
        </div>
        <button className="min-h-11 cursor-pointer text-sm font-bold underline underline-offset-4" onClick={() => { setHistory([]); setMixing(false) }}>התחלת משחק חדש <span aria-hidden="true" className="mr-1 text-xl">↻</span></button>
      </header>

      <div className="mt-5 grid flex-1 gap-4 lg:grid-cols-[minmax(245px,1fr)_minmax(0,3fr)]">
        <section aria-label="במת ההגרלה" className="stage relative isolate flex min-h-[490px] flex-col items-center overflow-hidden rounded-[24px] border-2 border-[#18263e] bg-[#2f5ea3] px-4 py-5 text-white lg:col-start-2 lg:row-start-1 [&_.raffle-field:has(.mixing)]:overflow-visible">
          <div className="z-10 self-start rounded-full border border-white px-4 py-1 text-sm font-bold">✦ &nbsp; במת ההגרלה</div>
          <div className="raffle-field relative flex w-full flex-1 items-center justify-center overflow-hidden py-4">
            <div aria-hidden="true" className="orbit absolute left-1/2 top-1/2 h-[66%] w-[86%] -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-[50%] border border-[#93cbe7]/65" />
            <Spark className="absolute right-[9%] top-[18%] w-[7%] text-[#fbd553]" />
            <Spark className="absolute bottom-[10%] left-[9%] w-[5%] text-[#93cbe7]" />
            <Spark className="absolute left-[15%] top-[13%] w-[4%] text-[#e89ab0]" />
            <div className={`relative grid aspect-square w-[min(42vw,34vh,330px)] min-w-[150px] place-items-center ${mixing ? `mixing ${history.length ? 'returning' : ''}` : ''}`} dir="ltr">
              {cards.map((id, i) => (
                <div key={id} aria-hidden={selected && id !== last ? true : undefined} className={`paper absolute inset-0 overflow-hidden rounded-[12px] border-2 border-[#18263e] bg-white p-[5%] text-[#18263e] ${selected ? (id === last ? 'single-card z-[8]' : 'dropped-card') : cards.length > 1 ? (i === 0 ? 'left-card' : i === 1 && cards.length === 3 ? 'middle-card' : 'right-card') : 'single-card'}`}>
                  <Artwork item={art[id]} />
                </div>
              ))}
            </div>
          </div>
          <div className="z-10 text-center">
            <h2 aria-live="polite" className="min-h-[1.5em] text-[clamp(25px,3vw,48px)] leading-[1.45] font-black">{mixing ? null : selected ? art[last].name : 'מָה יַעֲלֶה בַּגּוֹרָל?'}</h2>
            <button onClick={draw} disabled={!pool.length} className="mt-1 min-h-14 w-[min(66vw,280px)] cursor-pointer rounded-xl border-2 border-[#18263e] bg-[#fbd553] px-5 py-1 text-[clamp(24px,3vw,39px)] leading-[1.5] font-black text-[#18263e] shadow-[0_5px_0_#18263e] enabled:hover:bg-[#ffe584] enabled:active:translate-y-1 disabled:cursor-default">
              <span aria-hidden="true" className="ml-3 text-[.65em]">{mixing ? '◆' : '↻'}</span>{mixing ? 'בְּחִירָה' : 'עִרְבּוּב'}
            </button>
          </div>
        </section>

        <aside className="flex flex-col gap-4 lg:col-start-1 lg:row-start-1">
          <section className="rounded-[24px] border-2 border-[#18263e] bg-[#93cbe7] p-5">
            <h2 className="text-xl font-extrabold">נותרו בהגרלה</h2>
            <div className="mt-1 flex items-baseline gap-3" aria-live="polite"><strong className="text-[clamp(62px,8vw,112px)] leading-none font-black tabular-nums">{String(pool.length).padStart(2, '0')}</strong><span className="text-lg font-bold">מתוך {art.length}</span></div>
            <div aria-hidden="true" className="mt-4 flex gap-1.5">{art.map((item, i) => <span key={item.file} className={`h-2 flex-1 rounded-full border border-[#18263e] ${i < pool.length ? 'bg-[#18263e]' : ''}`} />)}</div>
          </section>
          <section className="flex flex-1 flex-col rounded-[24px] border-2 border-[#18263e] bg-[#fcfcfd] p-5">
            <h2 className="flex items-center justify-between gap-2 border-b border-[#18263e] pb-3 text-xl font-extrabold">כבר נבחרו <span className="rounded-full bg-[#f1c6d3] px-3 py-1 text-sm tabular-nums">{history.length}</span></h2>
            {history.length ? <ol className="mt-3 grid gap-2">{history.map(id => <li key={id} className="flex items-center gap-3 border-b border-[#18263e]/20 pb-2 font-bold"><div className="size-12 shrink-0"><Artwork item={art[id]} /></div>{art[id].name}</li>)}</ol> :
              <div className="grid flex-1 place-content-center justify-items-center gap-3 py-7 text-center"><div aria-hidden="true" className="flex gap-2">{art.map(item => <span key={item.file} className="grid size-10 place-items-center rounded-lg border border-dashed border-[#2f5ea3] text-[#2f5ea3]">✦</span>)}</div><p className="font-semibold">כאן יופיעו האיורים שנבחרו</p></div>}
          </section>
        </aside>
      </div>
    </main>
  )
}