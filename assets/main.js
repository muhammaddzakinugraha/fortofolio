    // Render lucide icons
    lucide.createIcons();

    // Tahun footer
    document.getElementById('year').textContent = new Date().getFullYear();


    // Theme toggle (persist localStorage)
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme') || 'light'; // Mengambil tema yang tersimpan, jika ada
  htmlEl.setAttribute('data-theme', stored); // Mengatur tema awal sesuai dengan yang ada di localStorage
  themeToggle.querySelector('input').checked = stored === 'dark'; // Memeriksa status checkbox berdasarkan tema yang tersimpan
  
  // Mengatur event listener ketika checkbox di klik
  themeToggle.querySelector('input').addEventListener('change', () => {
    const now = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; // Toggle antara light dan dark
    htmlEl.setAttribute('data-theme', now); // Mengubah tema pada elemen HTML
    localStorage.setItem('theme', now); // Menyimpan preferensi tema ke localStorage
  });


    // Reveal on scroll
    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
    }, { threshold: .15 });
    revealEls.forEach(el => io.observe(el));

    // Projects filter
    const buttons = document.querySelectorAll('#filterButtons [data-filter]');
    const cards = document.querySelectorAll('[data-cat]');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('btn-active'));
        btn.classList.add('btn-active');
        const key = btn.dataset.filter;
        cards.forEach(c => {
          c.classList.toggle('hidden', key !== 'all' && c.dataset.cat !== key);
        });
      });
    });

    // Magnet hover (mengambang ketika kursor dekat)
    const magnets = document.querySelectorAll('.magnet');
    const POWER = 90;      // jarak pengaruh (px)
    const STRENGTH = 0.22; // seberapa kuat tarikannya
    const ROTATE = 10;     // max rotasi (deg)

    window.addEventListener('mousemove', (e) => {
      magnets.forEach(el => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top  + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);

        if (dist < POWER) {
          const t = (1 - dist / POWER) * STRENGTH;
          const mx = dx * t;
          const my = dy * t;
          const mr = (dx / rect.width) * ROTATE * t;
          el.style.setProperty('--mx', mx.toFixed(2) + 'px');
          el.style.setProperty('--my', my.toFixed(2) + 'px');
          el.style.setProperty('--mr', mr.toFixed(2) + 'deg');
          el.classList.add('floating');
        } else {
          el.classList.remove('floating');
          el.style.removeProperty('--mx');
          el.style.removeProperty('--my');
          el.style.removeProperty('--mr');
        }
      });
    });

    // Kembalikan ke posisi awal saat mouse keluar dari window
    window.addEventListener('mouseleave', () => {
      magnets.forEach(el => { el.classList.remove('floating'); el.style = ''; });
    });