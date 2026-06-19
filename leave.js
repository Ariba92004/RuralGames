/* ============================================================
   leave.js
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav('leave');
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebarOverlay').classList.toggle('open');
  });
  document.getElementById('sidebarOverlay').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');
  });

  /* Leave type radio styling */
  document.querySelectorAll('.leave-type-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.leave-type-opt').forEach(o=>o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });

  /* Date range → duration */
  function calcDuration() {
    const from = document.getElementById('dateFrom').value;
    const to   = document.getElementById('dateTo').value;
    const dv   = document.getElementById('durationVal');
    const db   = document.getElementById('durationBadge');
    if(from && to) {
      const diff = Math.round((new Date(to) - new Date(from)) / 86400000) + 1;
      if(diff > 0) {
        dv.textContent = diff + (diff===1?' day':' days');
        db.textContent = diff + ' working day' + (diff===1?'':'s');
        db.className   = 'badge badge-gold';
      } else {
        dv.textContent = '—';
        db.textContent = 'Invalid range';
        db.className   = 'badge badge-red';
      }
    } else {
      dv.textContent = '— days';
      db.textContent = 'Select dates';
      db.className   = 'badge badge-gold';
    }
  }
  document.getElementById('dateFrom').addEventListener('change', calcDuration);
  document.getElementById('dateTo').addEventListener('change',   calcDuration);

  /* Set default dates */
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm   = String(today.getMonth()+1).padStart(2,'0');
  const dd   = String(today.getDate()).padStart(2,'0');
  document.getElementById('dateFrom').value = `${yyyy}-${mm}-${dd}`;
  const next = new Date(today); next.setDate(next.getDate()+1);
  document.getElementById('dateTo').value = next.toISOString().split('T')[0];
  calcDuration();

  /* Submit */
  document.getElementById('submitLeave').addEventListener('click', () => {
    const reason = document.getElementById('leaveReason').value.trim();
    const type   = document.querySelector('input[name=leaveType]:checked')?.value;
    const from   = document.getElementById('dateFrom').value;
    const to     = document.getElementById('dateTo').value;
    if(!reason) { showToast('Please add a reason for your leave request.', 'error'); return; }
    if(!from || !to) { showToast('Please select a date range.', 'error'); return; }
    showToast('Leave request submitted successfully! Your manager will be notified.', 'success');
  });
});