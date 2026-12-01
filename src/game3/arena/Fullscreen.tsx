import { useEffect, useState } from 'react'
import { canFullscreen, iPhone, installed, isFullscreen, onFullscreenChange, toggleFullscreen } from './fullscreenApi'

/** 「全屏游玩」: real fullscreen where the browser allows it, otherwise a short guide (iPhone Safari). Hidden when opened from the Home Screen. */
export function FullscreenButton({ className = 'arena-full' }: { className?: string }) {
  const [, redraw] = useState(0)
  const [guide, setGuide] = useState(false)
  useEffect(() => onFullscreenChange(() => redraw(n => n + 1)), [])
  if (installed()) return null
  const on = isFullscreen()
  return <>
    <button className={className} aria-pressed={on} onClick={() => { if (canFullscreen()) void toggleFullscreen().then(() => redraw(n => n + 1)); else setGuide(true) }}>
      <span aria-hidden="true">⛶</span> {on ? '退出全屏' : '全屏游玩'}
    </button>
    {guide && <FullscreenGuide onClose={() => setGuide(false)} />}
  </>
}

function FullscreenGuide({ onClose }: { onClose: () => void }) {
  useEffect(() => { const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }; window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key) }, [onClose])
  const phone = iPhone()
  return <section className="arena-full-guide" role="dialog" aria-modal="true" aria-labelledby="arena-full-title" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
    <div>
      <small>{phone ? 'iPhone 全屏' : '全屏'}</small>
      <h2 id="arena-full-title">{phone ? 'iPhone 的 Safari 不允许网页直接全屏' : '这个浏览器不允许网页直接全屏'}</h2>
      <ol>
        <li><b>最好：添加到主屏幕</b>
          <span>{phone ? '点 Safari 的「分享」按钮（方框加向上箭头）→ 往下找「添加到主屏幕」→ 添加。' : '打开浏览器菜单 → 「添加到主屏幕」或「安装应用」。'}之后从主屏幕的「鼎革」图标打开：没有地址栏，整块屏幕都是战场。</span>
          <em>从主屏幕打开时的存档与浏览器里的分开，已解锁的君王要重新赢一次。</em></li>
        {phone && <li><b>马上：隐藏工具栏</b>
          <span>把手机横过来，点地址栏左边的「aA」（或页面菜单图标）→「隐藏工具栏」。点屏幕最上方可以把工具栏叫回来。</span></li>}
      </ol>
      <button autoFocus className="arena-go" onClick={onClose}>知道了</button>
    </div>
  </section>
}
