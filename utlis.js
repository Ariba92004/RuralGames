/* ============================================================
   PIXELFORGE STUDIO — SHARED JAVASCRIPT UTILITIES
   utils.js  |  Include this in every page
   ============================================================ */

/* ── Toast Notifications ── */
function initToasts() {
  if (!document.querySelector('.toast-container')) {
    const c = document.createElement('div');
    c.className = 'toast-container';
    document.body.appendChild(c);
  }
}

function showToast(message, type = 'info', duration = 3500) {
  initToasts();
  const icons = {
    success: `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#22c55e" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
    error:   `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#ef4444" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
    info:    `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#3b82f6" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><circle cx="12" cy="8" r="1" fill="#3b82f6" stroke="none"/></svg>`,
  };
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `${icons[type] || icons.info}<span style="flex:1">${message}</span>
    <button onclick="this.parentElement.remove()" style="background:none;border:none;cursor:pointer;color:var(--t-3);padding:0;display:flex">
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>`;
  document.querySelector('.toast-container').appendChild(t);
  setTimeout(() => { t.classList.add('toast-out'); setTimeout(() => t.remove(), 300); }, duration);
}

/* ── Sidebar Toggle (mobile) ── */
function initSidebar() {
  const sidebar  = document.querySelector('.sidebar');
  const overlay  = document.querySelector('.sidebar-overlay');
  const hamburger = document.querySelector('.hamburger');
  if (!sidebar) return;
  function open()  { sidebar.classList.add('open'); overlay.classList.add('open'); }
  function close() { sidebar.classList.remove('open'); overlay.classList.remove('open'); }
  if (hamburger) hamburger.addEventListener('click', open);
  if (overlay)   overlay.addEventListener('click', close);
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => { if(window.innerWidth <= 900) close(); });
  });
}

/* ── Active Nav Highlight ── */
function setActiveNav(pageId) {
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === pageId);
  });
}

/* ── Particle Canvas ── */
function initParticles(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  let mouse = { x: -9999, y: -9999 };

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  const COLORS = ['232,176,89','234,88,12','168,85,247'];
  for (let i = 0; i < 60; i++) {
    const c = COLORS[Math.floor(Math.random() * COLORS.length)];
    particles.push({
      x: Math.random()*1920, y: Math.random()*1080,
      vx:(Math.random()-0.5)*0.22, vy:(Math.random()-0.5)*0.22,
      r:Math.random()*1.5+0.4, a:Math.random()*0.35+0.08, color:c
    });
  }

  function draw() {
    ctx.clearRect(0,0,W,H);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if(p.x<0)p.x=W; if(p.x>W)p.x=0;
      if(p.y<0)p.y=H; if(p.y>H)p.y=0;
      const dx=p.x-mouse.x, dy=p.y-mouse.y, dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<90){const f=(90-dist)/90*0.5; p.x+=dx/dist*f; p.y+=dy/dist*f;}
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(${p.color},${p.a})`; ctx.fill();
      for(let j=i+1;j<particles.length;j++){
        const q=particles[j],ex=p.x-q.x,ey=p.y-q.y,d=Math.sqrt(ex*ex+ey*ey);
        if(d<120){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
          ctx.strokeStyle=`rgba(${p.color},${(1-d/120)*0.10})`;ctx.lineWidth=0.5;ctx.stroke();}
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* ── Animate Counter ── */
function animateCount(el, target, duration = 1200, suffix = '') {
  let start = 0, startTime = null;
  function step(ts) {
    if (!startTime) startTime = ts;
    const progress = Math.min((ts - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 4);
    el.textContent = Math.round(start + (target - start) * ease) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ── Format date ── */
function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', { month:'short', day:'numeric', year:'numeric' }).format(date instanceof Date ? date : new Date(date));
}

/* ── Confirm Modal ── */
function confirmModal(message, onConfirm) {
  const overlay = document.createElement('div');
  overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:9998;
    display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);animation:fadeIn .2s ease`;
  overlay.innerHTML = `
    <div style="background:var(--bg-elevated);border:1px solid var(--glass-b);border-radius:var(--radius-xl);
      padding:36px 40px;max-width:400px;width:90%;text-align:center;box-shadow:var(--shadow-card);">
      <div style="width:52px;height:52px;border-radius:50%;background:var(--red-bg);border:1px solid rgba(239,68,68,.3);
        display:flex;align-items:center;justify-content:center;margin:0 auto 20px;">
        <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#ef4444" stroke-width="2.5">
          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/><circle cx="12" cy="17" r="1" fill="#ef4444" stroke="none"/>
        </svg>
      </div>
      <p style="font-family:'Outfit',sans-serif;font-weight:700;font-size:1.1rem;margin-bottom:10px;">Are you sure?</p>
      <p style="color:var(--t-2);font-size:.875rem;margin-bottom:28px;">${message}</p>
      <div style="display:flex;gap:12px;justify-content:center;">
        <button class="btn btn-ghost" id="modal-cancel">Cancel</button>
        <button class="btn btn-danger" id="modal-confirm">Confirm</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  document.getElementById('modal-cancel').onclick  = () => overlay.remove();
  document.getElementById('modal-confirm').onclick = () => { overlay.remove(); onConfirm(); };
  overlay.addEventListener('click', e => { if(e.target===overlay) overlay.remove(); });
}

/* ── Init on DOM ready ── */
document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
});