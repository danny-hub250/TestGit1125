// 스킬 바 애니메이션 (IntersectionObserver)
const animateSkills = () => {
  const fills = document.querySelectorAll('.skill-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.width = el.dataset.width || el.style.width;
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(fill => {
    fill.dataset.width = fill.style.width;
    fill.style.width = '0';
    observer.observe(fill);
  });
};

// 섹션 등장 애니메이션
const animateSections = () => {
  const cards = document.querySelectorAll('.card, .profile-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
  });
};

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// 버튼 클릭 피드백
document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
  btn.addEventListener('click', function () {
    this.style.transform = 'scale(0.96)';
    setTimeout(() => (this.style.transform = ''), 150);
  });
});

document.addEventListener('DOMContentLoaded', () => {
  animateSections();
  setTimeout(animateSkills, 300);
});
