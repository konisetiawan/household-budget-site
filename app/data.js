export const categories = [
  { name: 'Housing', budget: 1450 }, { name: 'Groceries', budget: 720 }, { name: 'Transport', budget: 380 },
  { name: 'Utilities', budget: 260 }, { name: 'Dining', budget: 240 }, { name: 'Entertainment', budget: 180 },
  { name: 'Health', budget: 150 }, { name: 'Kids', budget: 320 }, { name: 'Subscriptions', budget: 86 },
  { name: 'Shopping', budget: 310 }, { name: 'Misc', budget: 120 }
];
export const transactions = [
  { id: 'pay-maya', date: '2026-11-03', description: 'Paycheck Maya (teacher)', category: 'Income', amount: 2950, type: 'income' },
  { id: 'pay-daniel', date: '2026-11-05', description: 'Paycheck Daniel (electrician)', category: 'Income', amount: 2600, type: 'income' },
  { id: 'weekend-jobs', date: '2026-11-15', description: 'Weekend jobs Daniel', category: 'Income', amount: 300, type: 'income' },
  { id: 'rent', date: '2026-11-01', description: 'Rent', category: 'Housing', amount: 1450, type: 'expense' },
  { id: 'grocery-1', date: '2026-11-02', description: 'GreenMart weekly shop', category: 'Groceries', amount: 186.40, type: 'expense' },
  { id: 'grocery-2', date: '2026-11-08', description: 'GreenMart weekly shop', category: 'Groceries', amount: 142.75, type: 'expense' },
  { id: 'grocery-3', date: '2026-11-15', description: 'GreenMart weekly shop', category: 'Groceries', amount: 168.90, type: 'expense' },
  { id: 'grocery-4', date: '2026-11-21', description: 'GreenMart weekly shop', category: 'Groceries', amount: 121.30, type: 'expense' },
  { id: 'grocery-5', date: '2026-11-27', description: 'GreenMart weekly shop', category: 'Groceries', amount: 96.55, type: 'expense' },
  { id: 'fuel-1', date: '2026-11-04', description: 'Fuel', category: 'Transport', amount: 45, type: 'expense' },
  { id: 'fuel-2', date: '2026-11-12', description: 'Fuel', category: 'Transport', amount: 48, type: 'expense' },
  { id: 'fuel-3', date: '2026-11-20', description: 'Fuel', category: 'Transport', amount: 42, type: 'expense' },
  { id: 'fuel-4', date: '2026-11-27', description: 'Fuel', category: 'Transport', amount: 46, type: 'expense' },
  { id: 'bus-passes', date: '2026-11-01', description: 'Bus passes', category: 'Transport', amount: 96, type: 'expense' },
  { id: 'car-insurance', date: '2026-11-10', description: 'Car insurance', category: 'Transport', amount: 120, type: 'expense' },
  { id: 'internet', date: '2026-11-01', description: 'Internet', category: 'Utilities', amount: 65, type: 'expense' },
  { id: 'electric', date: '2026-11-09', description: 'Electric', category: 'Utilities', amount: 118.60, type: 'expense' },
  { id: 'water', date: '2026-11-12', description: 'Water', category: 'Utilities', amount: 42.30, type: 'expense' },
  { id: 'phone', date: '2026-11-15', description: 'Phone', category: 'Utilities', amount: 58, type: 'expense' },
  { id: 'pizza', date: '2026-11-07', description: 'Pizza night', category: 'Dining', amount: 38.50, type: 'expense' },
  { id: 'family-lunch', date: '2026-11-14', description: 'Family lunch', category: 'Dining', amount: 52.75, type: 'expense' },
  { id: 'takeaway', date: '2026-11-21', description: 'Takeaway', category: 'Dining', amount: 44.20, type: 'expense' },
  { id: 'cafe', date: '2026-11-26', description: 'Cafe', category: 'Dining', amount: 28.90, type: 'expense' },
  { id: 'movie-night', date: '2026-11-16', description: 'Movie night', category: 'Entertainment', amount: 32, type: 'expense' },
  { id: 'board-game', date: '2026-11-22', description: 'Board game', category: 'Entertainment', amount: 24.99, type: 'expense' },
  { id: 'pharmacy', date: '2026-11-06', description: 'Pharmacy', category: 'Health', amount: 28.40, type: 'expense' },
  { id: 'dentist', date: '2026-11-18', description: 'Dentist copay', category: 'Health', amount: 75, type: 'expense' },
  { id: 'school-lunches', date: '2026-11-03', description: 'School lunches', category: 'Kids', amount: 85, type: 'expense' },
  { id: 'soccer-fees', date: '2026-11-10', description: 'Soccer fees', category: 'Kids', amount: 120, type: 'expense' },
  { id: 'school-books', date: '2026-11-17', description: 'School books', category: 'Kids', amount: 42.75, type: 'expense' },
  { id: 'haircuts', date: '2026-11-24', description: 'Haircuts', category: 'Kids', amount: 36, type: 'expense' },
  { id: 'netflix', date: '2026-11-01', description: 'Netflix', category: 'Subscriptions', amount: 15.49, type: 'expense' },
  { id: 'spotify', date: '2026-11-01', description: 'Spotify', category: 'Subscriptions', amount: 11.99, type: 'expense' },
  { id: 'cloud-storage', date: '2026-11-01', description: 'Cloud storage', category: 'Subscriptions', amount: 9.99, type: 'expense' },
  { id: 'gym', date: '2026-11-01', description: 'Gym', category: 'Subscriptions', amount: 45, type: 'expense' },
  { id: 'winter-coats', date: '2026-11-13', description: 'Winter coats', category: 'Shopping', amount: 189, type: 'expense' },
  { id: 'shoes', date: '2026-11-19', description: 'Shoes', category: 'Shopping', amount: 64.99, type: 'expense' },
  { id: 'home-goods', date: '2026-11-25', description: 'Home goods', category: 'Shopping', amount: 38.50, type: 'expense' },
  { id: 'birthday-gift', date: '2026-11-11', description: 'Birthday gift', category: 'Misc', amount: 45, type: 'expense' },
  { id: 'bank-fee', date: '2026-11-02', description: 'Bank fee', category: 'Misc', amount: 12, type: 'expense' },
  { id: 'pet-food', date: '2026-11-08', description: 'Pet food', category: 'Misc', amount: 32.80, type: 'expense' }
];
export const history = [
  { month: 'Jun', year: 2026, income: 5600, spent: 4180 }, { month: 'Jul', year: 2026, income: 5720, spent: 4350 },
  { month: 'Aug', year: 2026, income: 5650, spent: 4520 }, { month: 'Sep', year: 2026, income: 5800, spent: 4120 },
  { month: 'Oct', year: 2026, income: 5790, spent: 4010 }, { month: 'Nov', year: 2026, income: 5850, spent: 3920.05 }
];
export const goals = [
  { id: 'emergency', name: 'Emergency fund', target: 6000, saved: 4350 }, { id: 'holiday', name: 'Family holiday', target: 2400, saved: 1150 },
  { id: 'car', name: 'New car fund', target: 8000, saved: 2300 }, { id: 'education', name: 'Kids education', target: 3000, saved: 980 }
];
export const bills = [
  { id: 'bill-rent', name: 'Rent', amount: 1450, dueDay: 1, month: '2026-11', paid: true },
  { id: 'bill-internet', name: 'Internet', amount: 65, dueDay: 1, month: '2026-11', paid: true },
  { id: 'bill-gym', name: 'Gym', amount: 45, dueDay: 1, month: '2026-11', paid: true },
  { id: 'bill-netflix', name: 'Netflix', amount: 15.49, dueDay: 1, month: '2026-11', paid: true },
  { id: 'bill-spotify', name: 'Spotify', amount: 11.99, dueDay: 1, month: '2026-11', paid: true },
  { id: 'bill-electric', name: 'Electric', amount: 118.60, dueDay: 9, month: '2026-11', paid: true },
  { id: 'bill-car-insurance', name: 'Car insurance', amount: 120, dueDay: 10, month: '2026-11', paid: true },
  { id: 'bill-water', name: 'Water', amount: 42.30, dueDay: 12, month: '2026-11', paid: true },
  { id: 'bill-phone', name: 'Phone', amount: 58, dueDay: 15, month: '2026-11', paid: true },
  { id: 'bill-rent-dec', name: 'Rent', amount: 1450, dueDay: 1, month: '2026-12', paid: false },
  { id: 'bill-internet-dec', name: 'Internet', amount: 65, dueDay: 1, month: '2026-12', paid: false },
  { id: 'bill-gym-dec', name: 'Gym', amount: 45, dueDay: 1, month: '2026-12', paid: false }
];
export const plannedSavings = 1250;
const STORAGE_KEY = 'hearth-ledger-data';
const clone = value => JSON.parse(JSON.stringify(value));
export const initialData = () => ({ transactions: clone(transactions), categories: clone(categories), history: clone(history), goals: clone(goals), bills: clone(bills) });
export function loadData() {
  const baseline = initialData();
  if (typeof localStorage === 'undefined') return baseline;
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return stored && typeof stored === 'object' ? { ...baseline, ...stored } : baseline;
  } catch { return baseline; }
}
export function saveData(data) {
  if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
export function resetData() {
  if (typeof localStorage !== 'undefined') localStorage.removeItem(STORAGE_KEY);
  return initialData();
}
