const lessonsData = [
    {
      id: "l1",
      title: "USA History Club",
      type: "Lesson",
      description: "Explore America’s past, key events, and heroes that shaped the nation through fun discussions and quizzes.",
      photo: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop",
      start: "2025-10-28T14:00:00",
      end: "2025-10-28T15:00:00"
    },
    {
      id: "l2",
      title: "Robotics Club",
      type: "Program",
      description: "Build, code, and create! Learn robotics and teamwork while bringing ideas to life.",
      photo: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
      start: "2025-10-30T14:00:00",
      end: "2025-10-30T16:00:00"
    },
    {
      id: "l3",
      title: "Karaoke Singing Club",
      type: "Program",
      description: "Sing your favorite English songs, boost your confidence, and have fun with friends.",
      photo: "https://files.schudio.com/st-aidan-s-primary-school/imagecache/720x720s/gallery/karaoke-club/20250120_154449.jpg",
      start: "2025-11-06T15:00:00",
      end: "2025-11-06T16:00:00"
    },
    {
      id: "l4",
      title: "Grammar Club",
      type: "Lesson",
      description: "Improve your English grammar through games, challenges, and creative activities.",
      photo: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop",
      start: "2025-10-25T14:00:00",
      end: "2025-10-25T15:00:00"
    },
    {
        id: "l4",
        title: "Young Debaters Club",
        type: "Program",
        description: "Develop public speaking and critical thinking by debating interesting topics with peers.",
        photo: "https://content.production.cdn.art19.com/images/df/72/63/7a/df72637a-ea74-49cb-959b-cccb4368af74/26292ff739698835143661d21fceda4dd4bf64102f0d3340908638cc7847edc8c7a7a51cebdeed769596e57db5f8ca183328400a7f70588530a9dd5789144823.jpeg",
        start: "2025-10-25T15:00:00",
        end: "2025-10-25T16:30:00"
    },
    {
      id: "l5",
      title: "English for Kids",
      type: "Lesson",
      description: "Interactive English classes for children with songs, games, and fun projects.",
      photo: "https://englishfirstinstitute.ae/wp-content/uploads/2024/05/kids.webp",
      start: "2025-11-02T09:00:00",
      end: "2025-11-02T10:00:00"
    }
  ];
  
  function fmtDateTime(iso) {
    const d = new Date(iso);
    return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
  
  function renderLessons(list = lessonsData) {
    const grid = document.getElementById('lessonsGrid');
    grid.innerHTML = '';
    list.forEach(it => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img src="${it.photo}" alt="${it.title}">
        <div class="card-body">
          <h4>${it.title}</h4>
          <p class="muted">${it.type}</p>
          <p>${it.description.substring(0, 80)}...</p>
          <div class="card-footer">
            <button class="button primary" data-id="${it.id}" data-action="details">Details</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }
  
  function renderGallery(list) {
    const grid = document.getElementById('galleryGrid');
    grid.innerHTML = '';
    list.forEach(it => {
      const div = document.createElement('div');
      div.className = 'gallery-item';
      div.innerHTML = `
        <img src="${it.photo}" alt="${it.title}">
        <div class="g-meta"><strong>${it.title}</strong><br>${fmtDateTime(it.start)}</div>
      `;
      grid.appendChild(div);
    });
  }
  
  function renderSchedule(list) {
    const grid = document.getElementById('scheduleList');
    grid.innerHTML = '';
    [...list].sort((a,b)=> new Date(a.start)-new Date(b.start)).forEach(it=>{
      const div = document.createElement('div');
      div.className = 'schedule-item';
      div.innerHTML = `
        <div>
          <strong>${it.title}</strong>
          <div class="muted">${fmtDateTime(it.start)} — ${fmtDateTime(it.end)}</div>
        </div>
        <button class="button" data-id="${it.id}" data-action="details">Details</button>
      `;
      grid.appendChild(div);
    });
  }
  
  function setupFilters(){
    const search = document.getElementById('searchInput');
    const type = document.getElementById('filterType');
    const upcoming = document.getElementById('showUpcoming');
  
    function apply(){
      let filtered = [...lessonsData];
      if(search.value.trim()) filtered = filtered.filter(x=>x.title.toLowerCase().includes(search.value.toLowerCase()));
      if(type.value) filtered = filtered.filter(x=>x.type === type.value);
      if(upcoming.dataset.active==='1') filtered = filtered.filter(x=> new Date(x.start)>new Date());
      renderLessons(filtered); renderGallery(filtered); renderSchedule(filtered);
    }
  
    search.addEventListener('input', apply);
    type.addEventListener('change', apply);
    upcoming.addEventListener('click', ()=>{
      if(upcoming.dataset.active==='1'){upcoming.dataset.active='0'; upcoming.textContent='Upcoming only';}
      else {upcoming.dataset.active='1'; upcoming.textContent='Show all';}
      apply();
    });
  
    apply();
  }
  
  function showModal(item){
    const modal = document.getElementById('modal');
    document.getElementById('modalImage').src = item.photo;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalType').textContent = item.type;
    document.getElementById('modalTime').textContent = fmtDateTime(item.start)+' — '+fmtDateTime(item.end);
    document.getElementById('modalDesc').textContent = item.description;
    modal.classList.add('show');
  }
  
  function showToast(msg){
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(()=>t.classList.remove('show'), 4000);
  }
  
  document.addEventListener('click', e=>{
    const btn = e.target.closest('button[data-action]');
    if(!btn) return;
    const id = btn.dataset.id;
    const item = lessonsData.find(x=>x.id===id);
    if(item) showModal(item);
  });
  
  document.getElementById('modalClose').addEventListener('click', ()=> document.getElementById('modal').classList.remove('show'));
  document.getElementById('modal').addEventListener('click', e=>{
    if(e.target.id==='modal') e.target.classList.remove('show');
  });
  
  document.addEventListener('DOMContentLoaded', ()=>{
    document.getElementById('year').textContent = new Date().getFullYear();
    renderLessons();
    renderGallery(lessonsData);
    renderSchedule(lessonsData);
    setupFilters();
  
    document.getElementById('volunteerForm').addEventListener('submit', e=>{
      e.preventDefault();
      const n=e.target.name.value.trim(), em=e.target.email.value.trim();
      if(!n||!em){showToast('Please fill out all fields');return;}
      e.target.reset();
      showToast(`Thank you, ${n}! We'll contact you at ${em}.`);
    });
  });