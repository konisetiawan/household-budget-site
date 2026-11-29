import { loadData, saveData, resetData } from './data.js';
import { dashboard, transactionsView, budgetsView, billsView, goalsView, reportsView, notFound } from './views.js';

const app = document.querySelector('#app');
let data = loadData();
const routes = {
  '/': { title: 'Dashboard', view: dashboard },
  '/transactions': { title: 'Transactions', view: transactionsView },
  '/budgets': { title: 'Budgets', view: budgetsView },
  '/bills': { title: 'Bills', view: billsView },
  '/goals': { title: 'Goals', view: goalsView },
  '/reports': { title: 'Reports', view: reportsView }
};
window.__shotReady = false;

function persist() { saveData(data); }
function render() {
  window.__shotReady = false;
  const route = (location.hash || '#/').slice(1).split('?')[0] || '/';
  const page = routes[route];
  app.innerHTML = page ? page.view(data) : notFound();
  document.title = page ? page.title + ' — Hearth Ledger' : 'Page not found — Hearth Ledger';
  document.querySelectorAll('.site-nav a').forEach(link => {
    if (link.getAttribute('href') === '#' + route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  wirePage();
  requestAnimationFrame(() => { window.__shotReady = true; });
}
function showMessage(element, message, error = false) {
  if (!element) return;
  element.textContent = message;
  element.classList.toggle('error', error);
}
function applyTransactionFilters() {
  const category = document.querySelector('#category-filter')?.value || '';
  const query = (document.querySelector('#transaction-search')?.value || '').trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll('#transaction-rows tr').forEach(row => {
    const shown = (!category || row.dataset.category === category) && (!query || row.dataset.search.includes(query));
    row.hidden = !shown;
    if (shown) visible += 1;
  });
  const empty = document.querySelector('#empty-filter');
  if (empty) empty.hidden = visible > 0;
}
function wirePage() {
  const form = document.querySelector('#transaction-form');
  if (form) {
    const categorySelect = form.querySelector('select[name="category"]');
    const syncCategory = () => {
      const income = form.querySelector('input[name="type"]:checked')?.value === 'income';
      const incomeOption = [...categorySelect.options].find(option => option.value === 'Income');
      if (income && !incomeOption) categorySelect.add(new Option('Income', 'Income'));
      else if (!income && incomeOption) incomeOption.remove();
      categorySelect.disabled = income;
      if (income) categorySelect.value = 'Income';
    };
    form.querySelectorAll('input[name="type"]').forEach(input => input.addEventListener('change', syncCategory));
    syncCategory();
    form.addEventListener('submit', event => {
      event.preventDefault();
      const values = new FormData(form);
      const description = String(values.get('description') || '').trim();
      const date = String(values.get('date') || '');
      const amount = Number(values.get('amount'));
      const type = String(values.get('type') || 'expense');
      const category = type === 'income' ? 'Income' : String(values.get('category') || '');
      if (!description || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(amount) || amount <= 0) {
        showMessage(document.querySelector('#transaction-message'), 'Enter a date, description, and amount greater than zero.', true);
        return;
      }
      data.transactions.push({ id: 'entry-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7), date, description, category, amount: Math.round(amount * 100) / 100, type });
      persist();
      render();
    });
  }
  document.querySelectorAll('.delete-transaction').forEach(button => button.addEventListener('click', () => {
    data.transactions = data.transactions.filter(row => row.id !== button.dataset.id);
    persist();
    render();
  }));
  document.querySelector('#category-filter')?.addEventListener('change', applyTransactionFilters);
  document.querySelector('#transaction-search')?.addEventListener('input', applyTransactionFilters);
  document.querySelectorAll('.budget-edit').forEach(edit => edit.addEventListener('submit', event => {
    event.preventDefault();
    const amount = Number(new FormData(edit).get('budget'));
    const category = data.categories.find(row => row.name === edit.dataset.category);
    if (!category || !Number.isFinite(amount) || amount < 0) {
      showMessage(edit.querySelector('.save-note'), 'Enter a valid limit.', true);
      return;
    }
    category.budget = Math.round(amount * 100) / 100;
    persist();
    const name = edit.dataset.category;
    render();
    showMessage([...document.querySelectorAll('.budget-edit')].find(row => row.dataset.category === name)?.querySelector('.save-note'), 'Budget saved.');
  }));
  document.querySelectorAll('.bill-toggle').forEach(input => input.addEventListener('change', () => {
    const bill = data.bills.find(row => row.id === input.dataset.id);
    if (!bill) return;
    bill.paid = input.checked;
    persist();
    render();
  }));
  document.querySelectorAll('.goal-add').forEach(edit => edit.addEventListener('submit', event => {
    event.preventDefault();
    const amount = Number(new FormData(edit).get('amount'));
    const goal = data.goals.find(row => row.id === edit.dataset.id);
    if (!goal || !Number.isFinite(amount) || amount <= 0) {
      showMessage(edit.querySelector('.save-note'), 'Enter an amount greater than zero.', true);
      return;
    }
    goal.saved = Math.round((goal.saved + amount) * 100) / 100;
    persist();
    render();
  }));
}

document.querySelector('#reset-demo')?.addEventListener('click', () => {
  data = resetData();
  render();
});
window.addEventListener('hashchange', render);
render();
