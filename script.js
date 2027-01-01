const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.page-section');

function openPage(targetId) {
  sections.forEach((sec) => sec.classList.remove('active'));
  navButtons.forEach((btn) => btn.classList.remove('active'));

  const targetSection = document.getElementById(targetId);
  const targetBtn = document.querySelector(`.nav-btn[data-target="${targetId}"]`);

  if (targetSection) targetSection.classList.add('active');
  if (targetBtn) targetBtn.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => openPage(btn.dataset.target));
});

function filterProjects(status, btnEl) {
  document.querySelectorAll('#projectFilterBar .filter-btn').forEach((b) => b.classList.remove('active'));
  btnEl.classList.add('active');

  document.querySelectorAll('.project-item').forEach((item) => {
    item.style.display = (status === 'all' || item.dataset.status === status) ? 'block' : 'none';
  });
}

function filterBlog(category, btnEl) {
  document.querySelectorAll('#blogFilterBar .filter-btn').forEach((b) => b.classList.remove('active'));
  btnEl.classList.add('active');

  document.querySelectorAll('.blog-item').forEach((item) => {
    item.style.display = (category === 'all' || item.dataset.category === category) ? 'flex' : 'none';
  });
}

function openBlogModal(articleId) {
  const source = document.getElementById(articleId);
  const modal = document.getElementById('blogModal');
  const inner = document.getElementById('blogModalInner');
  if (source && modal && inner) {
    inner.innerHTML = source.innerHTML;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeBlogModal() {
  const modal = document.getElementById('blogModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function handleFeedback(e) {
  e.preventDefault();
  alert('Terima kasih atas saran dan kritikmu! (Hubungkan ke Formspree/Web3Forms agar masuk ke emailmu)');
  e.target.reset();
}

function handleContact(e) {
  e.preventDefault();
  alert('Pesan terkirim! (Hubungkan ke Formspree/Web3Forms agar masuk ke emailmu)');
  e.target.reset();
}