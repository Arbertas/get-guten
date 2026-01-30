'use strict';

const searchFormEl = document.getElementById('search-form');
const bookContainerEl = document.getElementById('book-container');
const pageContainerEl = document.getElementById('page-container');
const spinnerEl = document.getElementById('spinner');
const apiURL = 'https://gutendex.com/books';

const hideSpinner = () => {
  spinnerEl.classList.add('hidden');
  bookContainerEl.classList.remove('hidden');
  pageContainerEl.classList.remove('hidden');
};

const showSpinner = () => {
  bookContainerEl.classList.add('hidden');
  pageContainerEl.classList.add('hidden');
  spinnerEl.classList.remove('hidden');
};

// window.setTimeout(hideSpinner, 3000);

const setPageListeners = () => {
  const previousPageEl = document.getElementById('previous-page');
  const nextPageEl = document.getElementById('next-page');
  previousPageEl?.addEventListener('click', e => {
    e.preventDefault();
    getBooks(e.target.href);
  });
  nextPageEl?.addEventListener('click', e => {
    e.preventDefault();
    getBooks(e.target.href);
  });
};

const renderBooks = data => {
  hideSpinner();
  data.forEach(book => {
    const html = `
      <li>
        <img src="${book.formats['image/jpeg']}">
        <h3>${book.title}</h3>
        <p>${book.authors[0]?.name || ''}</p>
        <p class="summary">${book.summaries[0] || ''}</p>
        <p class="categories">Filter by category: ${book.bookshelves.map(el => `<span>${el}</span>`).join('')}</p>
        <a href="${book.formats['application/epub+zip']}" class="btn book-download">Get EPUB</a>
      </li>
    `;
    bookContainerEl.insertAdjacentHTML('beforeend', html);
  });
};

const renderPages = (previousPage, nextPage) => {
  pageContainerEl.innerHTML = '';
  const previousMarkup = `<li><a href="${previousPage}" id="previous-page" class="btn">Previous page</a></li>`;
  const nextMarkup = `<li><a href="${nextPage}" id="next-page" class="btn">Next page</a></li>`;
  previousPage && pageContainerEl.insertAdjacentHTML('beforeend', previousMarkup);
  nextPage && pageContainerEl.insertAdjacentHTML('beforeend', nextMarkup);
};

const getBooks = async href => {
  bookContainerEl.innerHTML = '';
  showSpinner();
  try {
    const res = await fetch(href);
    if (!res.ok) throw new Error(`Response: ${res.status}`);
    const books = await res.json();
    console.log(books);
    renderBooks(books.results);
    renderPages(books.previous, books.next);
    setPageListeners();
  } catch (err) {
    console.log(err);
  }
};

searchFormEl.addEventListener('submit', e => {
  e.preventDefault();
  const query = document.getElementById('search-input').value;
  console.log(query);
  getBooks(apiURL + `?search=${query}`);
});

bookContainerEl.addEventListener('click', e => {
  if (e.target.tagName !== 'SPAN') return;
  getBooks(apiURL + `?topic=${e.target.textContent}`);
});

getBooks(apiURL);
