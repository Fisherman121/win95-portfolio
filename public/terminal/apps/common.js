// small helpers shared by the terminal's app pages
const App = {
  canvas(el = document.querySelector('canvas')) {
    const ctx = el.getContext('2d')
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      el.width = Math.floor(el.clientWidth * dpr)
      el.height = Math.floor(el.clientHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      App.w = el.clientWidth; App.h = el.clientHeight
      if (App.onResize) App.onResize()
    }
    window.addEventListener('resize', fit); fit()
    return ctx
  },
  pos(e, el) { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } },
  param(name, def) { const v = new URLSearchParams(location.search).get(name); return v === null || v === '' || v === 'undefined' ? def : v },
  num(name, def) { const v = parseFloat(App.param(name, def)); return isFinite(v) ? v : def },
  loop(fn) { let last = performance.now(); const step = t => { const dt = Math.min((t - last) / 1000, 1 / 20); last = t; fn(dt, t); requestAnimationFrame(step) }; requestAnimationFrame(step) },
}
