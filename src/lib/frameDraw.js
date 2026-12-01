// Canvas drawing for photo frames and news cards (1080px export).
// The same design language as the SVG preview: gradient background,
// decorative pattern, photo window, headline and footer brand.

export function drawPhotoFrame(ctx, frame, photo, st) {
  const W = 1080, H = 1080
  const g = ctx.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, frame.bg1)
  g.addColorStop(1, frame.bg2)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)
  // decorative dots
  ctx.fillStyle = 'rgba(255,255,255,0.14)'
  for (let x = 40; x < W; x += 90) for (let y = 40; y < H; y += 90) {
    ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill()
  }
  // accent border
  ctx.strokeStyle = frame.accent; ctx.lineWidth = 14
  ctx.strokeRect(28, 28, W - 56, H - 56)
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3
  ctx.strokeRect(48, 48, W - 96, H - 96)

  // photo window
  const cx = W / 2, cy = 500
  ctx.save()
  if (frame.photo === 'circle') {
    ctx.beginPath(); ctx.arc(cx, cy, 300, 0, Math.PI * 2); ctx.clip()
  } else {
    roundRect(ctx, cx - 320, cy - 300, 640, 600, 36); ctx.clip()
  }
  if (photo) {
    const base = frame.photo === 'circle' ? 640 : 700
    const dw = base * st.scale
    const dh = (photo.height / photo.width) * dw
    ctx.drawImage(photo, cx - dw / 2 + st.x, cy - dh / 2 + st.y, dw, dh)
  } else {
    ctx.fillStyle = '#e2e8f0'; ctx.fillRect(cx - 340, cy - 320, 680, 640)
    ctx.fillStyle = '#94a3b8'; ctx.font = '600 44px "Hind Siliguri", sans-serif'
    ctx.textAlign = 'center'; ctx.fillText('এখানে আপনার ছবি আসবে', cx, cy)
  }
  ctx.restore()
  // photo ring
  ctx.strokeStyle = frame.accent; ctx.lineWidth = 10
  ctx.beginPath()
  if (frame.photo === 'circle') ctx.arc(cx, cy, 300, 0, Math.PI * 2)
  else roundRect(ctx, cx - 320, cy - 300, 640, 600, 36)
  ctx.stroke()

  // headline
  ctx.fillStyle = frame.accent2; ctx.textAlign = 'center'
  ctx.font = '800 84px "Hind Siliguri", sans-serif'
  ctx.fillText(frame.headline, cx, 170)
  ctx.fillStyle = '#ffffff'; ctx.font = '600 44px "Hind Siliguri", sans-serif'
  ctx.fillText(frame.sub, cx, 235)
  // name / designation for text frames
  if (st.name) {
    ctx.fillStyle = frame.accent; ctx.font = '700 56px "Hind Siliguri", sans-serif'
    ctx.fillText(st.name, cx, 950)
  }
  if (st.designation) {
    ctx.fillStyle = '#ffffff'; ctx.font = '500 40px "Hind Siliguri", sans-serif'
    ctx.fillText(st.designation, cx, 1005)
  }
  ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = '500 28px "Hind Siliguri", sans-serif'
  ctx.fillText('SP Card Maker', cx, 1052)
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath()
}

function fitFont(ctx, text, maxWidth, startSize, weight = 700) {
  let size = startSize
  ctx.font = `${weight} ${size}px "Hind Siliguri", sans-serif`
  while (size > 28 && ctx.measureText(text).width > maxWidth) {
    size -= 4
    ctx.font = `${weight} ${size}px "Hind Siliguri", sans-serif`
  }
  return size
}

export function drawNewsCard(ctx, tpl, data) {
  const W = 1080, H = data.size === 'square' ? 1080 : 1350
  ctx.fillStyle = tpl.bg; ctx.fillRect(0, 0, W, H)
  // top band
  ctx.fillStyle = tpl.accent; ctx.fillRect(0, 0, W, 150)
  if (data.logoImg) {
    ctx.drawImage(data.logoImg, 48, 30, 90, 90)
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'
    fitFont(ctx, data.logoText || 'SP Card Maker', 500, 48, 800)
    ctx.fillText(data.logoText || 'SP Card Maker', 155, 92)
  } else {
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'
    fitFont(ctx, data.logoText || 'SP Card Maker', 500, 52, 800)
    ctx.fillText(data.logoText || 'SP Card Maker', 48, 95)
  }
  ctx.textAlign = 'right'; ctx.font = '600 40px "Hind Siliguri", sans-serif'
  ctx.fillText(data.category || 'সংবাদ', W - 48, 95)
  // breaking ribbon
  if (tpl.style === 'breaking') {
    ctx.fillStyle = '#b91c1c'; ctx.fillRect(0, 150, W, 90)
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = '800 52px "Hind Siliguri", sans-serif'
    ctx.fillText('ব্রেকিং নিউজ', W / 2, 215)
  }
  // photo area (placeholder block or uploaded image drawn by caller via data.photo)
  const py = tpl.style === 'breaking' ? 270 : 190
  const ph = 480
  ctx.save()
  roundRect(ctx, 48, py, W - 96, ph, 24); ctx.clip()
  if (data.photo) {
    const dw = W - 96, dh = (data.photo.height / data.photo.width) * dw
    ctx.drawImage(data.photo, 48, py + (ph - dh) / 2, dw, dh)
  } else {
    const g = ctx.createLinearGradient(48, py, W - 48, py + ph)
    g.addColorStop(0, tpl.accent); g.addColorStop(1, '#0f172a')
    ctx.fillStyle = g; ctx.fillRect(48, py, W - 96, ph)
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.textAlign = 'center'
    ctx.font = '600 44px "Hind Siliguri", sans-serif'
    ctx.fillText('ছবির জায়গা', W / 2, py + ph / 2)
  }
  ctx.restore()
  // headline (auto-fit, wrapped)
  ctx.fillStyle = '#0f172a'; ctx.textAlign = 'left'
  const lines = wrapText(ctx, data.headline || 'এখানে শিরোনাম লিখুন', W - 96, 92)
  let y = py + ph + 110
  lines.slice(0, 3).forEach((line) => { ctx.fillText(line, 48, y); y += 104 })
  // body
  ctx.fillStyle = '#475569'
  const bodyLines = wrapText(ctx, data.body || '', W - 96, 44, 500)
  bodyLines.slice(0, 3).forEach((line) => { ctx.fillText(line, 48, y); y += 58 })
  // footer: logo + QR placeholder
  const fy = H - 110
  ctx.fillStyle = tpl.accent; ctx.fillRect(48, fy, 300, 8)
  ctx.fillStyle = '#0f172a'; ctx.font = '700 40px "Hind Siliguri", sans-serif'
  ctx.fillText(data.logoText || 'SP Card Maker', 48, fy + 62)
  ctx.fillStyle = '#0f172a'
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    if ((i * 5 + j) % 3 !== 0) ctx.fillRect(W - 180 + i * 26, fy - 30 + j * 26, 20, 20)
  }
  ctx.fillStyle = '#64748b'; ctx.font = '500 28px "Hind Siliguri", sans-serif'; ctx.textAlign = 'right'
  ctx.fillText('QR', W - 200, fy + 62)
  // free-plan watermark
  if (data.plan === 'free') {
    ctx.save(); ctx.globalAlpha = 0.16; ctx.translate(W / 2, H / 2); ctx.rotate(-0.5)
    ctx.fillStyle = '#0f172a'; ctx.textAlign = 'center'; ctx.font = '800 110px "Hind Siliguri", sans-serif'
    ctx.fillText('SP Card Maker', 0, 0); ctx.restore()
  }
}

function wrapText(ctx, text, maxWidth, size, weight = 700) {
  ctx.font = `${weight} ${size}px "Hind Siliguri", sans-serif`
  const words = text.split(/\s+/)
  const lines = []
  let line = ''
  for (const w of words) {
    const test = line ? line + ' ' + w : w
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w }
    else line = test
  }
  if (line) lines.push(line)
  return lines
}
