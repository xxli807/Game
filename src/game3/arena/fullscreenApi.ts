// 全屏。桌面、安卓、iPad 的浏览器可以直接全屏；iPhone 的 Safari 不允许网页全屏，
// 只能「添加到主屏幕」后从图标打开（没有地址栏），或在 Safari 的「aA」菜单里隐藏工具栏。

type Doc = Document & { webkitFullscreenEnabled?: boolean; webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void }
type El = HTMLElement & { webkitRequestFullscreen?: () => void }
const doc = () => document as Doc

/** Opened from the Home Screen (or an installed app): already without browser bars. */
// (display-mode: fullscreen) also matches while a normal tab is in fullscreen, so that case is excluded.
export const installed = () => typeof window !== 'undefined' && (
  (matchMedia('(display-mode: fullscreen)').matches && !isFullscreen()) || matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true)
/** The browser lets a page go fullscreen itself (not iPhone Safari). */
export const canFullscreen = () => Boolean(doc().fullscreenEnabled || doc().webkitFullscreenEnabled)
export const isFullscreen = () => Boolean(doc().fullscreenElement || doc().webkitFullscreenElement)
export const iPhone = () => typeof navigator !== 'undefined' && /iPhone|iPod/.test(navigator.userAgent)

/** Enter or leave fullscreen; on phones also try to hold landscape. Returns whether it is now fullscreen. */
export async function toggleFullscreen(): Promise<boolean> {
  try {
    if (isFullscreen()) { if (document.exitFullscreen) await document.exitFullscreen(); else doc().webkitExitFullscreen?.(); return false }
    const root = document.documentElement as El
    if (root.requestFullscreen) await root.requestFullscreen({ navigationUI: 'hide' }); else root.webkitRequestFullscreen?.()
    // Android Chrome can lock the orientation once fullscreen; other browsers refuse and that is fine.
    try { await (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }).lock?.('landscape') } catch { /* not allowed here */ }
    return true
  } catch { return isFullscreen() }
}

/** Re-render when fullscreen starts or ends (also by the Esc key or the system gesture). */
export function onFullscreenChange(fn: () => void) {
  document.addEventListener('fullscreenchange', fn); document.addEventListener('webkitfullscreenchange', fn)
  return () => { document.removeEventListener('fullscreenchange', fn); document.removeEventListener('webkitfullscreenchange', fn) }
}
