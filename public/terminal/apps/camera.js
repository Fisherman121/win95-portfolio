// Very small motion tracker: compares camera frames and reports where movement is.
// Nothing is recorded or sent anywhere; frames stay in this page.
const Motion = {
  async start(videoEl) {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 160, height: 120, facingMode: 'user' }, audio: false })
    videoEl.srcObject = stream; await videoEl.play()
    this.v = videoEl; this.c = document.createElement('canvas'); this.c.width = 80; this.c.height = 60
    this.x = this.c.getContext('2d', { willReadFrequently: true }); this.prev = null; this.cx = 0.5; this.amount = 0
    return true
  },
  // returns {x: 0..1 (mirrored, so 0 is the player's left), amount}
  read() {
    if (!this.v) return null
    const { c, x } = this; x.drawImage(this.v, 0, 0, c.width, c.height)
    const d = x.getImageData(0, 0, c.width, c.height).data
    const g = new Uint8Array(c.width * c.height); for (let i = 0; i < g.length; i++) g[i] = (d[i*4] + d[i*4+1] + d[i*4+2]) / 3
    if (this.prev) { let sx = 0, n = 0
      for (let i = 0; i < g.length; i++) if (Math.abs(g[i] - this.prev[i]) > 28) { sx += i % c.width; n++ }
      this.amount = n / g.length
      if (n > g.length * 0.01) this.cx = this.cx * 0.6 + (1 - sx / n / c.width) * 0.4 }
    this.prev = g; return { x: this.cx, amount: this.amount }
  }
}
