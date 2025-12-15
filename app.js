// Simple wishes app using localStorage
const STORAGE_KEY = 'monita_monito_wishes_v1';

const form = document.getElementById('wishForm');
const codenameInput = document.getElementById('codename');
const wishInput = document.getElementById('wish');
const tableBody = document.querySelector('#wishesTable tbody');
const clearBtn = document.getElementById('clearBtn');

let wishes = [];

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    wishes = raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to load wishes', e);
    wishes = [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
  } catch (e) {
    console.error('Failed to save wishes', e);
  }
}

function render() {
  tableBody.innerHTML = '';
  if (wishes.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.setAttribute('colspan', '4');
    td.className = 'small-muted';
    td.textContent = 'No wishes yet — be the first!';
    tr.appendChild(td);
    tableBody.appendChild(tr);
    return;
  }

  wishes.forEach((w, i) => {
    const tr = document.createElement('tr');
    const num = document.createElement('td'); num.textContent = i + 1;
    const code = document.createElement('td'); code.textContent = w.codename;
    const wish = document.createElement('td'); wish.textContent = w.wish;
    const time = document.createElement('td'); time.textContent = new Date(w.added).toLocaleString();
    tr.appendChild(num);
    tr.appendChild(code);
    tr.appendChild(wish);
    tr.appendChild(time);
    tableBody.appendChild(tr);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const codename = codenameInput.value.trim();
  const wishText = wishInput.value.trim();
  if (!codename || !wishText) return;
  const item = {codename, wish: wishText, added: new Date().toISOString()};
  wishes.unshift(item); // newest first
  save();
  render();
  form.reset();
  codenameInput.focus();
});

clearBtn.addEventListener('click', () => {
  if (!confirm('Clear all wishes? This cannot be undone.')) return;
  wishes = [];
  save();
  render();
});

// init
load();
render();
