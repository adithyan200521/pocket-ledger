const STORAGE_KEY = 'pocket-ledger-expenses-v1';
const categoryIcons = {
  'Food & drink': '♨', Transport: '↗', Shopping: '◇', Bills: '⌂',
  Entertainment: '♫', Health: '+', Other: '✳'
};

const form = document.querySelector('#expense-form');
const list = document.querySelector('#expense-list');
const emptyState = document.querySelector('#empty-state');
const filter = document.querySelector('#filter-category');
const amountInput = document.querySelector('#amount');
const dateInput = document.querySelector('#date');
let expenses = loadExpenses();

dateInput.value = new Date().toLocaleDateString('en-CA');
render();

function loadExpenses() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(isValidExpense) : [];
  } catch {
    return [];
  }
}

function isValidExpense(item) {
  return item && typeof item.id === 'string' && typeof item.description === 'string' &&
    Number.isFinite(item.amount) && item.amount > 0 && typeof item.category === 'string' &&
    typeof item.date === 'string';
}

function saveExpenses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function render() {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  document.querySelector('#total-spent').textContent = formatMoney(total);
  document.querySelector('#expense-count').textContent = `${expenses.length} ${expenses.length === 1 ? 'expense' : 'expenses'} recorded`;

  const totalsByCategory = expenses.reduce((totals, expense) => {
    totals[expense.category] = (totals[expense.category] || 0) + expense.amount;
    return totals;
  }, {});
  const topCategory = Object.entries(totalsByCategory).sort((a, b) => b[1] - a[1])[0];
  document.querySelector('#top-category').textContent = topCategory ? topCategory[0] : '—';

  const visibleExpenses = expenses
    .filter(expense => filter.value === 'all' || expense.category === filter.value)
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  list.replaceChildren(...visibleExpenses.map(createExpenseRow));
  emptyState.hidden = visibleExpenses.length > 0;
  if (expenses.length && !visibleExpenses.length) {
    emptyState.querySelector('strong').textContent = 'Nothing in this category.';
    emptyState.querySelector('span:last-child').textContent = 'Try another filter to see your expenses.';
  } else {
    emptyState.querySelector('strong').textContent = 'A fresh start.';
    emptyState.querySelector('span:last-child').textContent = 'Your expenses will show up here once you add one.';
  }
}

function createExpenseRow(expense) {
  const row = document.createElement('article');
  row.className = 'expense-row';

  const icon = document.createElement('span');
  icon.className = 'expense-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = categoryIcons[expense.category] || categoryIcons.Other;

  const main = document.createElement('div');
  main.className = 'expense-main';
  const name = document.createElement('p');
  name.className = 'expense-name';
  name.textContent = expense.description;
  const meta = document.createElement('p');
  meta.className = 'expense-meta';
  meta.textContent = `${expense.category} · ${formatDate(expense.date)}`;
  main.append(name, meta);

  const value = document.createElement('span');
  value.className = 'expense-value';
  value.textContent = `−${formatMoney(expense.amount)}`;
  const remove = document.createElement('button');
  remove.className = 'delete-button';
  remove.type = 'button';
  remove.textContent = '×';
  remove.setAttribute('aria-label', `Delete ${expense.description}`);
  remove.addEventListener('click', () => {
    expenses = expenses.filter(item => item.id !== expense.id);
    saveExpenses();
    render();
  });
  row.append(icon, main, value, remove);
  return row;
}

function formatMoney(amount) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(amount);
}

function formatDate(date) {
  const [year, month, day] = date.split('-').map(Number);
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    .format(new Date(year, month - 1, day));
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const amount = Number(amountInput.value);
  if (!Number.isFinite(amount) || amount <= 0) return;

  expenses.push({
    id: crypto.randomUUID(),
    description: form.elements.description.value.trim(),
    amount,
    category: form.elements.category.value,
    date: dateInput.value
  });
  saveExpenses();
  form.reset();
  dateInput.value = new Date().toLocaleDateString('en-CA');
  filter.value = 'all';
  render();
  form.elements.description.focus();
});

filter.addEventListener('change', render);
