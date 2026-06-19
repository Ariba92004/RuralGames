/* ============================================================
   announcements.js
   ============================================================ */
const ANNOUNCEMENTS = [
  { id:1, emoji:'📌', title:'Project Nexus — Alpha Milestone Reached!', body:'We are thrilled to announce that Project Nexus has officially hit its Alpha milestone. The team has worked incredibly hard over the last sprint and the results speak for themselves. A huge congratulations to everyone involved.', category:'project', date:'Today, 9:00 AM', author:'Studio Head', pinned:true, unread:true },
  { id:2, emoji:'🎨', title:'New Art Review Cycle Starts Monday', body:'Starting this Monday, all concept art submissions must go through the updated art review pipeline in the Employee Portal. Please ensure your assets are uploaded by Sunday evening for the review to begin on schedule.', category:'project', date:'Today, 8:15 AM', author:'Art Director', pinned:false, unread:true },
  { id:3, emoji:'🏢', title:'Office Closure — Christmas & New Year', body:'Please note that the studio will be closed from December 24 through January 1. For teams with live service obligations, a separate roster will be shared by your department head. Wishing everyone a wonderful holiday!', category:'company', date:'Yesterday', author:'HR Team', pinned:false, unread:true },
  { id:4, emoji:'⚙️', title:'Build v2.4.1 Deployed to Staging', body:'Build v2.4.1 has been deployed to the staging environment. Key changes include the new water shader, improved AI pathfinding, and 40+ bug fixes from the last sprint. Please help test before Wednesday cutoff.', category:'tech', date:'Dec 17', author:'Build Team', pinned:false, unread:false },
  { id:5, emoji:'👥', title:'Updated Work From Home Policy', body:'Effective January 2025, the hybrid policy allows up to 3 days WFH per week for all full-time employees. Please coordinate with your team lead to ensure adequate studio coverage. Full details in the Employee Handbook.', category:'hr', date:'Dec 15', author:'HR Team', pinned:false, unread:false },
  { id:6, emoji:'🚀', title:'Aurora Engine 3.0 — Public Roadmap Released', body:'We have published the Aurora Engine 3.0 public roadmap. Highlights include Nanite-style virtualised geometry, real-time global illumination and a completely revamped asset pipeline. Feedback welcome on the internal wiki.', category:'tech', date:'Dec 12', author:'Engineering Lead', pinned:false, unread:false },
];

function renderAnnouncements(list) {
  const feed = document.getElementById('annFeed');
  feed.innerHTML = '';
  list.forEach(a => {
    const card = document.createElement('div');
    card.className = `ann-card${a.pinned?' pinned':''}`;
    card.innerHTML = `
      ${a.pinned ? '<div class="pin-icon">📌 Pinned</div>' : a.unread ? '<div class="unread-dot"></div>' : ''}
      <div class="ann-card-top">
        <span class="ann-card-emoji">${a.emoji}</span>
        <div class="ann-card-title">${a.title}</div>
        <span class="badge ${a.category==='project'?'badge-gold':a.category==='hr'?'badge-purple':a.category==='tech'?'badge-blue':'badge-green'}">${a.category}</span>
      </div>
      <div class="ann-card-body">${a.body}</div>
      <div class="ann-card-foot">
        <span>By ${a.author}</span><span>·</span><span>${a.date}</span>
        ${a.unread ? '<span class="badge badge-blue" style="margin-left:auto">New</span>' : ''}
      </div>`;
    card.addEventListener('click', () => { showToast(`Marked as read: "${a.title.substring(0,40)}…"`, 'info'); a.unread=false; card.querySelector('.unread-dot')?.remove(); card.querySelector('.badge-blue:last-child')?.remove(); });
    feed.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setActiveNav('announcements');
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebarOverlay').classList.toggle('open');
  });
  document.getElementById('sidebarOverlay').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');
  });

  renderAnnouncements(ANNOUNCEMENTS);

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
      this.classList.add('active');
      const f = this.dataset.filter;
      renderAnnouncements(f==='all' ? ANNOUNCEMENTS : ANNOUNCEMENTS.filter(a=>a.category===f));
    });
  });
});