/* ============================================================
   profile.js — Profile page logic
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav('profile');
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebarOverlay').classList.toggle('open');
  });
  document.getElementById('sidebarOverlay').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');
  });

  /* Stat counters */
  document.querySelectorAll('[data-count]').forEach(el => {
    const v = el.dataset.count;
    if(!isNaN(v) && !v.includes('.')) setTimeout(() => animateCount(el, parseInt(v), 1000), 300);
  });

  /* Tabs */
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function() {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      document.getElementById('tab-'+this.dataset.tab).classList.add('active');
    });
  });

  /* Save button */
  document.getElementById('saveProfileBtn').addEventListener('click', () => {
    showToast('Profile saved successfully!', 'success');
  });

  /* Skills */
  let skills = ['Blender','ZBrush','Substance Painter','Unreal Engine 5','Photoshop','Illustrator','Maya','Houdini','Marvelous Designer'];
  function renderSkills() {
    const grid = document.getElementById('skillsGrid');
    grid.innerHTML = '';
    skills.forEach((s, i) => {
      const tag = document.createElement('div');
      tag.className = 'skill-tag';
      tag.innerHTML = `${s}<button data-i="${i}" aria-label="Remove">✕</button>`;
      tag.querySelector('button').addEventListener('click', () => { skills.splice(i,1); renderSkills(); });
      grid.appendChild(tag);
    });
  }
  renderSkills();
  document.getElementById('addSkillBtn').addEventListener('click', () => {
    const inp = document.getElementById('skillInput');
    const val = inp.value.trim();
    if(val && !skills.includes(val)) { skills.push(val); renderSkills(); showToast(`"${val}" added!`, 'success'); }
    inp.value = '';
  });
  document.getElementById('skillInput').addEventListener('keydown', e => {
    if(e.key==='Enter') document.getElementById('addSkillBtn').click();
  });

  /* Proficiency bars */
  const proficiencies = [
    { name:'Character Art',    pct:92, color:'#E8B059' },
    { name:'Concept Design',   pct:85, color:'#ea580c' },
    { name:'3D Modelling',     pct:78, color:'#22c55e' },
    { name:'Texturing / PBR',  pct:88, color:'#3b82f6' },
    { name:'Art Direction',    pct:72, color:'#a855f7' },
  ];
  const profList = document.getElementById('proficiencyList');
  proficiencies.forEach(p => {
    profList.innerHTML += `
      <div style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px">
          <span style="font-size:.85rem;font-weight:500">${p.name}</span>
          <span style="font-size:.82rem;color:var(--t-2)">${p.pct}%</span>
        </div>
        <div style="height:5px;border-radius:3px;background:var(--bg-card-h);overflow:hidden">
          <div style="height:100%;border-radius:3px;background:${p.color};width:0%;transition:width 1.2s var(--ease)"
               data-target="${p.pct}%"></div>
        </div>
      </div>`;
  });
  setTimeout(() => {
    document.querySelectorAll('[data-target]').forEach(bar => {
      bar.style.width = bar.dataset.target;
    });
  }, 300);

  /* Heatmap */
  const heatmap = document.getElementById('heatmap');
  for(let i=0;i<16*7;i++){
    const d = document.createElement('div');
    const r = Math.random();
    const cls = r<.35?'hm-0':r<.6?'hm-1':r<.8?'hm-2':r<.92?'hm-3':'hm-4';
    d.className = `hm-day ${cls}`;
    d.title = `${Math.floor(r*6)} tasks`;
    heatmap.appendChild(d);
  }

  /* Activity table */
  const rows = [
    { task:'Desert biome concept art',    project:'Project Nexus',  date:'Dec 18',status:'In Progress' },
    { task:'Character rig: Nexus Warrior',project:'Project Nexus',  date:'Dec 17',status:'To Do' },
    { task:'Environment lighting review', project:'Project Nexus',  date:'Dec 16',status:'In Review' },
    { task:'Shader documentation update', project:'Aurora Engine',  date:'Dec 14',status:'Done' },
    { task:'Lobby screen animation',      project:'Project Nexus',  date:'Dec 12',status:'Done' },
  ];
  const tbl = document.getElementById('activityTable');
  tbl.innerHTML = `<thead><tr><th>Task</th><th>Project</th><th>Date</th><th>Status</th></tr></thead><tbody>
    ${rows.map(r=>`<tr>
      <td style="font-weight:500">${r.task}</td>
      <td style="color:var(--t-2)">${r.project}</td>
      <td style="color:var(--t-3)">${r.date}</td>
      <td><span class="badge ${r.status==='Done'?'badge-green':r.status==='In Review'?'badge-gold':'badge-blue'}">${r.status}</span></td>
    </tr>`).join('')}</tbody>`;
});