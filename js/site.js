{
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
  }

  const filters = document.querySelector('.filters');
  if (filters) {
    const cards = [...document.querySelectorAll('[data-cat]')];
    const count = document.getElementById('count');
    const apply = (cat) => {
      let n = 0;
      for (const c of cards) {
        const show = cat === 'all' || c.dataset.cat.split(' ').includes(cat);
        c.hidden = !show;
        if (show) n++;
      }
      for (const b of filters.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.f === cat));
      if (count) count.textContent = n + (n === 1 ? ' project' : ' projects');
      try { sessionStorage.setItem('pf-filter', cat); } catch (e) {}
    };
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) apply(b.dataset.f);
    });
    let start = 'all';
    try { start = sessionStorage.getItem('pf-filter') || 'all'; } catch (e) {}
    if (!filters.querySelector('[data-f="' + start + '"]')) start = 'all';
    apply(start);
  }

  // stacked tables label their cells on phones
  for (const t of document.querySelectorAll('table.stack')) {
    const heads = [...t.rows[0].cells].map((c) => c.textContent);
    for (const r of [...t.rows].slice(1)) [...r.cells].forEach((c, i) => { c.dataset.l = heads[i] || ''; });
  }
}
