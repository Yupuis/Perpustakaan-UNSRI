// Filter toggle (mobile)
const filterToggle = document.getElementById('filter-toggle');
const filterPanel = document.getElementById('filter-panel');
const filterIcon = document.getElementById('filter-icon');

if (filterToggle && filterPanel && filterIcon) {
  filterToggle.addEventListener('click', () => {
    const isHidden = filterPanel.classList.toggle('hidden');
    filterIcon.style.transform = isHidden ? '' : 'rotate(180deg)';
  });
}

// Filter, search, and sort logic
const bookGrid = document.getElementById('book-grid');
const books = Array.from(document.querySelectorAll('#book-grid [data-genre]'));
const searchInput = document.getElementById('catalog-search');
const sortSelect = document.getElementById('sort-select');
const resultCount = document.getElementById('result-count');
const emptyState = document.getElementById('empty-state');

function applyFilters() {
  const checkedGenres = Array.from(document.querySelectorAll('input[name="genre"]:checked')).map(i => i.value);
  const checkedStatuses = Array.from(document.querySelectorAll('input[name="status"]:checked')).map(i => i.value);
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;

  books.forEach(book => {
    const genre = book.dataset.genre;
    const status = book.dataset.status;
    const title = book.querySelector('.book-title')?.textContent?.toLowerCase() || '';
    const author = book.querySelector('.book-author')?.textContent?.toLowerCase() || '';
    const genreMatch = checkedGenres.includes('semua') || checkedGenres.includes(genre) || checkedGenres.length === 0;
    const statusMatch = checkedStatuses.length === 0 || checkedStatuses.includes(status);
    const textMatch = !query || title.includes(query) || author.includes(query);

    if (genreMatch && statusMatch && textMatch) {
      book.style.display = '';
      visible++;
    } else {
      book.style.display = 'none';
    }
  });

  resultCount.innerHTML = `Menampilkan <strong class="text-[#1e3a8a]">${visible}</strong> buku`;
  emptyState.classList.toggle('hidden', visible > 0);
  bookGrid.classList.toggle('hidden', visible === 0);
}

sortSelect.addEventListener('change', () => {
  const mode = sortSelect.value;
  const sorted = [...books];
  if (mode === 'az' || mode === 'za') {
    sorted.sort((a, b) => {
      const ta = a.querySelector('.book-title')?.textContent || '';
      const tb = b.querySelector('.book-title')?.textContent || '';
      return mode === 'az' ? ta.localeCompare(tb) : tb.localeCompare(ta);
    });
  }
  sorted.forEach(el => bookGrid.appendChild(el));
});

document.getElementById('apply-filter').addEventListener('click', applyFilters);

document.getElementById('reset-filter').addEventListener('click', () => {
  document.querySelectorAll('input[name="genre"]').forEach(i => { i.checked = i.value === 'semua'; });
  document.querySelectorAll('input[name="status"]').forEach(i => { i.checked = i.value === 'tersedia'; });
  searchInput.value = '';
  sortSelect.value = 'default';
  books.forEach(el => bookGrid.appendChild(el));
  applyFilters();
});

document.getElementById('clear-search').addEventListener('click', () => {
  document.getElementById('reset-filter').click();
});

searchInput.addEventListener('input', applyFilters);

// Parse URL params for pre-filtering (from category links or hero search)
const params = new URLSearchParams(window.location.search);
const genreParam = params.get('genre');
const qParam = params.get('q');

if (genreParam) {
  document.querySelectorAll('input[name="genre"]').forEach(i => {
    i.checked = i.value === genreParam;
  });
}

if (qParam) {
  searchInput.value = qParam;
  document.querySelectorAll('input[name="status"]').forEach(i => { i.checked = true; });
}

// Pass judul & penulis via URL query params on "Pinjam" links
books.forEach(book => {
  const borrowLink = book.querySelector('a[href="peminjaman.html"]');
  if (borrowLink) {
    const title = book.querySelector('.book-title')?.textContent?.trim() || '';
    const author = book.querySelector('.book-author')?.textContent?.trim() || '';
    const borrowParams = new URLSearchParams();
    if (title) borrowParams.set('judul', title);
    if (author) borrowParams.set('penulis', author);
    borrowLink.href = `peminjaman.html?${borrowParams.toString()}`;
  }
});

applyFilters();
