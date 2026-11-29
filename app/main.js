import { loadData, saveData, resetData } from './data.js';
import {
  dashboard,
  transactionsView,
  budgetsView,
  billsView,
  goalsView,
  reportsView,
  notFound,
} from './views.js';

let data = loadData();

const money = (amount) => Number(amount).toLocaleString('en-US', {
  style: 'currency',
  currency: 'USD',
});

function showMessage(element, text, isError) {
  if (!element) return;
  element.textContent = text;
  element.classList.toggle('is-error', Boolean(isError));
}

function currentRoute() {
  const hash = window.location.hash;
  return hash === '' ? '#/' : hash;
}

function activateCurrentNavLink(route) {
  const activeRoute = route === '' ? '#/' : route;
  document.querySelectorAll('.site-nav a').forEach((link) => {
    const isActive = (link.getAttribute('href') || '') === activeRoute;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function render() {
  const app = document.querySelector('#app');
  if (!app) return;

  const route = currentRoute();
  const views = {
    '#/': dashboard,
    '#/transactions': transactionsView,
    '#/budgets': budgetsView,
    '#/bills': billsView,
    '#/goals': goalsView,
    '#/reports': reportsView,
  };
  app.innerHTML = (views[route] || notFound)(data);
  activateCurrentNavLink(route);

  if (route === '#/transactions') bindTransactions();
  if (route === '#/budgets') bindBudgets();
  if (route === '#/bills') bindBills();
  if (route === '#/goals') bindGoals();
}

function bindTransactions() {
  const categoryFilter = document.querySelector('#category-filter');
  const searchInput = document.querySelector('#transaction-search');
  const rows = Array.from(document.querySelectorAll('#transaction-rows tr'));
  const emptyMessage = document.querySelector('#empty-filter');

  const applyFilters = () => {
    const selectedCategory = categoryFilter?.value || '';
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    rows.forEach((row) => {
      const pill = row.querySelector('.category-pill');
      const category = row.dataset.category || pill?.textContent.trim() || '';
      const matchesCategory = !selectedCategory || selectedCategory === 'All' || category === selectedCategory;
      const matchesSearch = row.textContent.toLowerCase().includes(query);
      const matches = matchesCategory && matchesSearch;
      row.style.display = matches ? '' : 'none';
      if (matches) visibleCount += 1;
    });

    if (emptyMessage) emptyMessage.style.display = visibleCount === 0 ? '' : 'none';
  };

  categoryFilter?.addEventListener('change', applyFilters);
  searchInput?.addEventListener('input', applyFilters);
  applyFilters();

  const form = document.querySelector('#transaction-form');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const namedField = (name, fallbackSelector) => {
      const named = form.elements.namedItem(name);
      return named && 'value' in named ? named : form.querySelector(fallbackSelector);
    };
    const dateField = namedField('date', 'input[type="date"]');
    const descriptionField = namedField('description', 'input[name="description"]')
      || form.querySelector('input[type="text"]');
    const amountField = namedField('amount', 'input[name="amount"]')
      || form.querySelector('input[type="number"]');
    const categoryField = form.querySelector('select[name="category"]');
    const typeField = form.querySelector('input[name="type"]:checked');
    const date = dateField?.value || '';
    const description = (descriptionField?.value || '').trim();
    const category = categoryField?.value || '';
    const amount = Number(amountField?.value);
    const type = typeField?.value;
    const knownCategory = category === 'Income'
      || data.categories.some((item) => item.name === category);

    if (!date || !description || !knownCategory || !Number.isFinite(amount) || amount <= 0
      || (type !== 'income' && type !== 'expense')) {
      showMessage(
        document.querySelector('#transaction-message'),
        'Enter a date, a description, a category and an amount greater than zero.',
        true,
      );
      return;
    }

    data.transactions.push({
      id: 'tx-' + Date.now().toString(36),
      date,
      description,
      category,
      amount,
      type,
    });
    saveData(data);
    form.reset();
    render();
  });

  document.querySelectorAll('.delete-transaction').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.id || button.closest('tr')?.dataset.id;
      if (!id) return;
      data.transactions = data.transactions.filter((transaction) => transaction.id !== id);
      saveData(data);
      render();
    });
  });
}

function bindBudgets() {
  document.querySelectorAll('.budget-edit').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const category = form.dataset.category || '';
      const amountField = form.querySelector('input[type="number"]');
      const rawLimit = amountField?.value?.trim() || '';
      const limit = Number(rawLimit);
      if (!rawLimit || !Number.isFinite(limit) || limit < 0) {
        showMessage(form.querySelector('.save-note'), 'Enter a valid limit.', true);
        return;
      }

      const budget = data.categories.find((item) => item.name === category);
      if (!budget) {
        showMessage(form.querySelector('.save-note'), 'Enter a valid limit.', true);
        return;
      }
      budget.budget = limit;
      saveData(data);
      render();
      const refreshedForm = Array.from(document.querySelectorAll('.budget-edit'))
        .find((item) => item.dataset.category === category);
      showMessage(refreshedForm?.querySelector('.save-note'), 'Budget saved.', false);
    });
  });
}

function bindBills() {
  document.querySelectorAll('.bill-toggle').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      const row = checkbox.closest('tr, .bill-row');
      const id = checkbox.dataset.id || checkbox.dataset.bill || row?.dataset.id;
      const bill = data.bills.find((item) => item.id === id);
      if (!bill) return;
      bill.paid = checkbox.checked;
      saveData(data);
      render();
    });
  });
}

function goalIdForForm(form) {
  const hiddenGoal = form.elements.namedItem('goal');
  return form.dataset.goal
    || (hiddenGoal && 'value' in hiddenGoal ? hiddenGoal.value : '')
    || form.querySelector('input[name="goal"]')?.value
    || form.closest('.goal-card')?.dataset.goal
    || '';
}

function bindGoals() {
  document.querySelectorAll('.goal-add').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const goalId = goalIdForForm(form);
      const amountField = form.querySelector('input[type="number"]');
      const amount = Number(amountField?.value);
      if (!Number.isFinite(amount) || amount <= 0) {
        showMessage(form.querySelector('.save-note'), 'Enter an amount greater than zero.', true);
        return;
      }

      const goal = data.goals.find((item) => item.id === goalId);
      if (!goal) {
        showMessage(form.querySelector('.save-note'), 'Enter an amount greater than zero.', true);
        return;
      }
      goal.saved += amount;
      saveData(data);
      render();
      const refreshedForm = Array.from(document.querySelectorAll('.goal-add'))
        .find((item) => goalIdForForm(item) === goalId);
      showMessage(refreshedForm?.querySelector('.save-note'), 'Saved.', false);
    });
  });
}

function initialize() {
  window.addEventListener('hashchange', render);
  document.querySelector('#reset-demo')?.addEventListener('click', () => {
    data = resetData();
    render();
  });
  render();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initialize, { once: true });
} else {
  initialize();
}
