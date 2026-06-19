/* ============================================================
   tasks.js — Task Management page logic
   ============================================================ */

const TASKS = [
  { id:1, title:'Character rig: Nexus Warrior', desc:'Complete full body rig with IK controls for the main warrior character. Include facial bones.', project:'Project Nexus', status:'todo', priority:'high', due:'Dec 22', points:'13 SP', assignee:'Alex Chen', avatar:'AC', tags:['Art','3D'] },
  { id:2, title:'UI Animation — Lobby Screen', desc:'Animate the main lobby screen transitions. Smooth fade-ins, button hover effects.', project:'Project Nexus', status:'todo', priority:'medium', due:'Dec 24', points:'5 SP', assignee:'Jay Park', avatar:'JP', tags:['UI'] },
  { id:3, title:'Write shader for water surface', desc:'PBR water shader with foam, depth fog, refraction and real-time reflections.', project:'Aurora Engine', status:'todo', priority:'low', due:'Jan 5', points:'8 SP', assignee:'Sam Liu', avatar:'SL', tags:['Tech'] },
  { id:4, title:'Concept art: Desert biome', desc:'Create 4 concept sheets for the Desert biome — rocks, ruins, vegetation, sky.', project:'Project Nexus', status:'inprogress', priority:'high', due:'Dec 20', points:'8 SP', assignee:'Alex Chen', avatar:'AC', tags:['Art','Concepts'] },
  { id:5, title:'Audio implementation — SFX pack', desc:'Integrate all combat SFX into the audio middleware. Ensure correct triggers.', project:'Project Nexus', status:'inprogress', priority:'medium', due:'Dec 21', points:'5 SP', assignee:'Mia Torres', avatar:'MT', tags:['Audio'] },
  { id:6, title:'Performance profiling — mobile', desc:'Run GPU profiling on Android build. Identify draw call hotspots.', project:'Aurora Engine', status:'inprogress', priority:'high', due:'Dec 19', points:'3 SP', assignee:'Sam Liu', avatar:'SL', tags:['Tech','Mobile'] },
  { id:7, title:'Review: Environment lighting pass', desc:'Review all lighting in the jungle zone. Check ambient occlusion and shadow cascades.', project:'Project Nexus', status:'review', priority:'high', due:'Dec 18', points:'5 SP', assignee:'Alex Chen', avatar:'AC', tags:['Art','Review'] },
  { id:8, title:'Localization — Korean strings', desc:'All UI strings exported and translated. Verify character encoding.', project:'Portal', status:'review', priority:'low', due:'Dec 30', points:'3 SP', assignee:'Jay Park', avatar:'JP', tags:['QA'] },
  { id:9, title:'Sprint retrospective slides', desc:'Prepare retrospective deck for the Friday meeting. Include velocity chart.', project:'Management', status:'review', priority:'medium', due:'Dec 20', points:'2 SP', assignee:'Mia Torres', avatar:'MT', tags:['PM'] },
];

const priorityColors = { high:'#ef4444', medium:'#E8B059', low:'#22c55e' };
const priorityBadges = { high:'badge-red', medium:'badge-gold', low:'badge-green' };

let currentRating = 0;

function renderCard(task) {
  const card = document.createElement('div');
  card.className = 'task-card';
  card.dataset.id = task.id;
  card.innerHTML = `
    <div class="priority-bar" style="background:${priorityColors[task.priority]}"></div>
    <div class="task-card-header">
      <div class="task-card-title">${task.title}</div>
      <span class="badge ${priorityBadges[task.priority]}" style="flex-shrink:0">${task.priority}</span>
    </div>
    <div class="task-card-desc">${task.desc.substring(0,90)}…</div>
    <div class="task-card-meta">
      ${task.tags.map(t=>`<span class="badge badge-blue">${t}</span>`).join('')}
      <span class="task-card-due" style="margin-left:8px">
        <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        ${task.due}
      </span>
      <div class="task-card-avatars">
        <div class="task-avatar">${task.avatar}</div>
      </div>
    </div>`;
  card.addEventListener('click', () => openPanel(task));
  return card;
}

function renderBoard(tasks) {
  const cols = { todo:[], inprogress:[], review:[] };
  tasks.forEach(t => { if(cols[t.status]) cols[t.status].push(t); });

  ['todo','inprogress','review'].forEach(status => {
    const colMap = { todo:'colTodo', inprogress:'colProgress', review:'colReview' };
    const countMap = { todo:'countTodo', inprogress:'countProgress', review:'countReview' };
    const col = document.getElementById(colMap[status]);
    col.innerHTML = '';
    cols[status].forEach(t => col.appendChild(renderCard(t)));
    document.getElementById(countMap[status]).textContent = cols[status].length;
  });
}

function openPanel(task) {
  document.getElementById('panelTitle').textContent = task.title;
  document.getElementById('panelProject').textContent = task.project;
  document.getElementById('panelDesc').textContent = task.desc;
  document.getElementById('panelAssignee').textContent = task.assignee;
  document.getElementById('panelAssigneeAvatar').textContent = task.avatar;
  document.getElementById('panelDue').textContent = task.due;
  document.getElementById('panelPoints').textContent = task.points;
  const sb = document.getElementById('panelStatus');
  sb.textContent = {todo:'To Do',inprogress:'In Progress',review:'In Review'}[task.status] || task.status;
  sb.className = 'badge ' + (task.status==='review'?'badge-green':task.status==='inprogress'?'badge-gold':'badge-blue');
  const pb = document.getElementById('panelPriority');
  pb.textContent = task.priority; pb.className = 'badge '+priorityBadges[task.priority];

  /* Art review: show only for Art tasks */
  document.getElementById('artReviewSection').style.display = task.tags.includes('Art') ? 'block' : 'none';

  /* Reset progress */
  const pv = Math.floor(Math.random()*60)+20;
  const slider = document.getElementById('progressSlider');
  slider.value = pv; slider.style.setProperty('--val', pv+'%');
  document.getElementById('progressVal').textContent = pv+'%';

  document.getElementById('panelOverlay').classList.add('open');
  document.getElementById('slidePanel').classList.add('open');
}

function closePanel() {
  document.getElementById('panelOverlay').classList.remove('open');
  document.getElementById('slidePanel').classList.remove('open');
}

document.addEventListener('DOMContentLoaded', () => {
  setActiveNav('tasks');

  /* Hamburger */
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebarOverlay').classList.toggle('open');
  });
  document.getElementById('sidebarOverlay').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');
  });

  renderBoard(TASKS);

  /* Filters */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const f = this.dataset.filter;
      let filtered = TASKS;
      if(f === 'todo')       filtered = TASKS.filter(t=>t.status==='todo');
      else if(f === 'inprogress') filtered = TASKS.filter(t=>t.status==='inprogress');
      else if(f === 'review')     filtered = TASKS.filter(t=>t.status==='review');
      else if(f === 'high')       filtered = TASKS.filter(t=>t.priority==='high');
      else if(f === 'art')        filtered = TASKS.filter(t=>t.tags.includes('Art'));
      renderBoard(filtered);
    });
  });

  /* Search */
  document.getElementById('taskSearch').addEventListener('input', function() {
    const q = this.value.toLowerCase();
    const filtered = q ? TASKS.filter(t=>t.title.toLowerCase().includes(q)||t.desc.toLowerCase().includes(q)) : TASKS;
    renderBoard(filtered);
  });

  /* Panel close */
  document.getElementById('panelClose').addEventListener('click', closePanel);
  document.getElementById('panelOverlay').addEventListener('click', closePanel);

  /* Progress slider */
  const slider = document.getElementById('progressSlider');
  slider.addEventListener('input', function() {
    document.getElementById('progressVal').textContent = this.value+'%';
    this.style.setProperty('--val', this.value+'%');
  });

  /* Star rating */
  const stars = document.querySelectorAll('.star');
  stars.forEach(star => {
    star.addEventListener('click', function() {
      currentRating = parseInt(this.dataset.star);
      stars.forEach((s,i) => s.classList.toggle('on', i < currentRating));
      showToast(`Rated ${currentRating}/5 stars`, 'success');
    });
    star.addEventListener('mouseenter', function() {
      const n = parseInt(this.dataset.star);
      stars.forEach((s,i) => s.classList.toggle('on', i < n));
    });
  });
  document.getElementById('starRow').addEventListener('mouseleave', () => {
    stars.forEach((s,i) => s.classList.toggle('on', i < currentRating));
  });

  /* Checklist */
  const checks = ['Block out composition','Rough colour pass','Detail linework','Final lighting','Export assets'];
  const cl = document.getElementById('checklistItems');
  checks.forEach((c,i) => {
    const div = document.createElement('div');
    div.className = 'checklist-item';
    const done = i < 2;
    div.innerHTML = `
      <div class="cl-box ${done?'done'?'done':''   :''}" data-i="${i}">
        ${done?`<svg width="10" height="8" viewBox="0 0 12 10" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1,5 4.5,8.5 11,1"/></svg>`:''}
      </div>
      <span class="cl-label ${done?'done':''}">${c}</span>`;
    cl.appendChild(div);
    div.querySelector('.cl-box').addEventListener('click', function() {
      const isDone = !this.classList.contains('done');
      this.classList.toggle('done', isDone);
      this.innerHTML = isDone ? `<svg width="10" height="8" viewBox="0 0 12 10" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1,5 4.5,8.5 11,1"/></svg>` : '';
      div.querySelector('.cl-label').classList.toggle('done', isDone);
    });
  });

  /* Comments */
  const demoComments = [
    { author:'Mia Torres', avatar:'MT', text:'Lighting pass looks great! Could we push the rim light a bit more for the warrior silhouette?', time:'2h ago' },
    { author:'Jay Park', avatar:'JP', text:'Agreed — also the foliage in the background feels a bit flat. Otherwise excellent work!', time:'1h ago' },
  ];
  const commentList = document.getElementById('commentList');
  demoComments.forEach(c => {
    commentList.innerHTML += `
      <div class="comment">
        <div class="avatar avatar-sm avatar-gold">${c.avatar}</div>
        <div class="comment-body">
          <div class="comment-author">${c.author}</div>
          <div class="comment-text">${c.text}</div>
          <div class="comment-time">${c.time}</div>
        </div>
      </div>`;
  });
  document.getElementById('commentSend').addEventListener('click', () => {
    const input = document.getElementById('commentInput');
    if(!input.value.trim()) return;
    commentList.innerHTML += `
      <div class="comment">
        <div class="avatar avatar-sm avatar-gold">AC</div>
        <div class="comment-body">
          <div class="comment-author">Alex Chen</div>
          <div class="comment-text">${input.value}</div>
          <div class="comment-time">Just now</div>
        </div>
      </div>`;
    input.value = '';
    showToast('Comment posted!', 'success');
  });

  /* New task btn */
  document.getElementById('newTaskBtn').addEventListener('click', () => {
    showToast('New task modal — coming in next update!', 'info');
  });
});