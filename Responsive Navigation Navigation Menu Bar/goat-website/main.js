// Small interactions: year, mobile nav toggle, smooth scroll, simple gallery click
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if(toggle){
  toggle.addEventListener('click', ()=>{
    if(nav.style.display === 'flex') nav.style.display = '';
    else nav.style.display = 'flex';
  });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth'});
    }
  });
});

// Contact form handler (no backend) - just show a friendly message
const form = document.getElementById('contact-form');
if(form){
  form.addEventListener('submit', e=>{
    e.preventDefault();
    alert('Thanks! Your message has been recorded locally.');
    form.reset();
  });
}

// Hero rotator: auto-advance slides
const slides = document.querySelectorAll('.hero-slide');
if(slides.length > 1){
  let current = 0;
  slides.forEach((s,i)=> { s.style.transition = 'opacity .6s'; s.style.opacity = '0'; });
  const show = idx => {
    slides.forEach((s,i)=> s.style.opacity = i===idx ? '1' : '0');
    // update dots
    document.querySelectorAll('.hero-dots button').forEach((b,i)=> b.classList.toggle('active', i===idx));
  };
  show(0);
  let auto = setInterval(()=>{ current = (current + 1) % slides.length; show(current); }, 5000);

  // create dots
  const dotsWrap = document.querySelector('.hero-dots');
  if(dotsWrap){
    slides.forEach((_,i)=>{
      const b = document.createElement('button');
      b.addEventListener('click', ()=>{ clearInterval(auto); current = i; show(i); });
      dotsWrap.appendChild(b);
    });
    dotsWrap.children[0].classList.add('active');
  }

  // prev/next buttons
  const prev = document.querySelector('.hero-prev');
  const next = document.querySelector('.hero-next');
  if(prev) prev.addEventListener('click', ()=>{ clearInterval(auto); current = (current - 1 + slides.length) % slides.length; show(current); });
  if(next) next.addEventListener('click', ()=>{ clearInterval(auto); current = (current + 1) % slides.length; show(current); });
}

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav');
if(navToggle && navList){
  navToggle.addEventListener('click', ()=>{
    navList.classList.toggle('mobile-open');
  });
}

// Dropdown click for mobile: toggle menu and aria-expanded
document.querySelectorAll('.drop-btn').forEach(btn=>{
  btn.addEventListener('click', e=>{
    const menu = btn.nextElementSibling;
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    if(menu){
      if(menu.style.display === 'block') menu.style.display = '';
      else menu.style.display = 'block';
    }
  });
});
