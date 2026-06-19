/* ============================================================
   dashboard.js — Dashboard page logic
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* Load user */
  const user = JSON.parse(localStorage.getItem('pf_user') || '{"name":"Alex Chen","role":"Lead Artist","avatar":"AC"}');
  document.querySelectorAll('[id*="Avatar"]').forEach(el => el.textContent = user.avatar || 'AC');
  document.querySelectorAll('[id*="Name"]').forEach(el => el.textContent = user.name.split(' ')[0]);
  if (document.getElementById('sidebarName')) document.getElementById('sidebarName').textContent = user.name;
  if (document.getElementById('sidebarRole')) document.getElementById('sidebarRole').textContent = user.role;

  /* Hamburger */
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebarOverlay').classList.toggle('open');
  });
  document.getElementById('sidebarOverlay').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');
  });

  /* Active nav */
  setActiveNav('dashboard');

  /* Animate stat counters */
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    setTimeout(() => animateCount(el, target, 1200, suffix), 300);
  });

  /* Bar chart */
  const barData = [
    { day:'Mon', val:65 }, { day:'Tue', val:82 }, { day:'Wed', val:54 },
    { day:'Thu', val:91 }, { day:'Fri', val:75 }, { day:'Sat', val:38 }, { day:'Sun', val:60 }
  ];
  const barChart = document.getElementById('barChart');
  barData.forEach((d, i) => {
    const col = document.createElement('div');
    col.className = 'bar-col';
    const bar = document.createElement('div');
    bar.className = 'bar' + (i === 3 ? ' active' : '');
    bar.style.height = '0px';
    bar.title = `${d.day}: ${d.val} tasks`;
    const lbl = document.createElement('div');
    lbl.className = 'bar-label';
    lbl.textContent = d.day;
    col.appendChild(bar); col.appendChild(lbl);
    barChart.appendChild(col);
    setTimeout(() => { bar.style.height = `${d.val * 1.35}px`; }, 200 + i * 60);
  });

  /* Donut chart */
  const donutData = [
    { label:'Completed', val:67, color:'#22c55e' },
    { label:'In Progress', val:24, color:'#E8B059' },
    { label:'Blocked',    val:6,  color:'#ef4444' },
    { label:'Not Started',val:11, color:'#3b82f6' },
  ];
  const total = donutData.reduce((s,d) => s+d.val, 0);
  const R = 44, CX = 60, CY = 60, stroke = 16;
  const circumf = 2 * Math.PI * R;
  const donutG = document.getElementById('donutG');
  let offset = 0;
  donutData.forEach(d => {
    const frac = d.val / total;
    const dash = frac * circumf;
    const circle = document.createElementNS('http://www.w3.org/2000/svg','circle');
    circle.setAttribute('cx', CX); circle.setAttribute('cy', CY); circle.setAttribute('r', R);
    circle.setAttribute('fill','none'); circle.setAttribute('stroke', d.color);
    circle.setAttribute('stroke-width', stroke);
    circle.setAttribute('stroke-dasharray', `${dash} ${circumf - dash}`);
    circle.setAttribute('stroke-dashoffset', -offset);
    circle.setAttribute('stroke-linecap','butt');
    donutG.appendChild(circle);
    offset += dash;
  });
  setTimeout(() => {
    animateCount(document.getElementById('donutCenter'), donutData[0].val, 1000, '');
  }, 400);

  const legend = document.getElementById('donutLegend');
  donutData.forEach(d => {
    legend.innerHTML += `<div class="legend-item">
      <div class="legend-dot" style="background:${d.color}"></div>
      <span style="color:var(--t-2)">${d.label}</span>
      <span style="margin-left:auto;font-weight:600">${d.val}</span>
    </div>`;
  });

  /* Activity list */
  const activities = [
    { icon:'✅', color:'var(--green-bg)',  label:'Task Completed',    desc:'Character rig for Nexus', time:'2m ago' },
    { icon:'🎨', color:'var(--blue-bg)',   label:'Art Review Started', desc:'Environment concept pack', time:'18m ago' },
    { icon:'📋', color:'var(--amber-bg)',  label:'Task Assigned',      desc:'UI animation polish',     time:'1h ago' },
    { icon:'🔔', color:'var(--purple-bg)', label:'Announcement',       desc:'Sprint demo Friday 3pm',  time:'3h ago' },
    { icon:'✈️', color:'rgba(232,176,89,.12)', label:'Leave Approved', desc:'Dec 24–26 approved',     time:'5h ago' },
  ];
  const actList = document.getElementById('activityList');
  activities.forEach(a => {
    actList.innerHTML += `
      <div class="activity-item">
        <div class="activity-icon" style="background:${a.color};font-size:16px">${a.icon}</div>
        <div class="activity-body">
          <strong>${a.label}</strong>
          <span>${a.desc} · ${a.time}</span>
        </div>
      </div>`;
  });

  /* Today's tasks */
  const tasks = [
    { name:'Review concept art batch #12', due:'Today 5pm', done:false },
    { name:'Update character shader docs',  due:'Today 6pm', done:false },
    { name:'Approve 3 team leave requests', due:'EOD',       done:false },
    { name:'Set up lighting rig for scene', due:'Yesterday', done:true  },
    { name:'Sync with audio team',          due:'Done',      done:true  },
  ];
  const taskList = document.getElementById('todayTaskList');
  tasks.forEach((t, i) => {
    const div = document.createElement('div');
    div.className = 'task-item';
    div.innerHTML = `
      <div class="task-check ${t.done?'done':''}" data-idx="${i}">
        ${t.done ? `<svg width="10" height="8" viewBox="0 0 12 10" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1,5 4.5,8.5 11,1"/></svg>` : ''}
      </div>
      <span class="task-name ${t.done?'done':''}">${t.name}</span>
      <span class="task-due">${t.due}</span>`;
    taskList.appendChild(div);
    div.querySelector('.task-check').addEventListener('click', function() {
      const done = !this.classList.contains('done');
      this.classList.toggle('done', done);
      this.innerHTML = done ? `<svg width="10" height="8" viewBox="0 0 12 10" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1,5 4.5,8.5 11,1"/></svg>` : '';
      div.querySelector('.task-name').classList.toggle('done', done);
      showToast(done ? 'Task marked complete!' : 'Task reopened', done ? 'success' : 'info');
    });
  });

});