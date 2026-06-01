import Dexie from 'dexie';

export const db = new Dexie('FarmerLedgerDB');

db.version(1).stores({
  transactions: '++id, amount, type, category, date, notes, voiceBlob, seasonId, isDeleted',
  seasons: '++id, name, cropName, startDate, endDate, expectedYield',
  categories: '++id, name, type, iconName, isCustom'
});

db.version(2).stores({
  transactions: '++id, amount, type, category, date, notes, voiceBlob, seasonId, isDeleted, ledgerType',
  categories: '++id, name, type, iconName, isCustom, ledgerType'
});

export async function seedCategories() {
  const count = await db.categories.count();
  if (count < 21) {
    await db.categories.clear();
    await db.categories.bulkAdd([
      { name: 'Seed Purchase', type: 'expense', iconName: 'leaf', isCustom: false, ledgerType: 'farm' },
      { name: 'Fertilizer Purchase', type: 'expense', iconName: 'flask-conical', isCustom: false, ledgerType: 'farm' },
      { name: 'Pesticide Purchase', type: 'expense', iconName: 'bug', isCustom: false, ledgerType: 'farm' },
      { name: 'Labor Wage', type: 'expense', iconName: 'users', isCustom: false, ledgerType: 'farm' },
      { name: 'Fuel Expense', type: 'expense', iconName: 'fuel', isCustom: false, ledgerType: 'farm' },
      { name: 'Irrigation Expense', type: 'expense', iconName: 'droplets', isCustom: false, ledgerType: 'farm' },
      { name: 'Equipment Repair', type: 'expense', iconName: 'wrench', isCustom: false, ledgerType: 'farm' },
      { name: 'Transport Expense', type: 'expense', iconName: 'truck', isCustom: false, ledgerType: 'farm' },
      { name: 'Crop Sale', type: 'income', iconName: 'wheat', isCustom: false, ledgerType: 'farm' },
      { name: 'Vegetable Sale', type: 'income', iconName: 'carrot', isCustom: false, ledgerType: 'farm' },
      { name: 'Fruit Sale', type: 'income', iconName: 'apple', isCustom: false, ledgerType: 'farm' },
      { name: 'Milk Sale', type: 'income', iconName: 'milk', isCustom: false, ledgerType: 'farm' },
      { name: 'Livestock Sale', type: 'income', iconName: 'cow', isCustom: false, ledgerType: 'farm' },
      { name: 'Government Subsidy', type: 'income', iconName: 'landmark', isCustom: false, ledgerType: 'farm' },
      { name: 'Rental Income', type: 'income', iconName: 'home', isCustom: false, ledgerType: 'farm' },
      { name: 'Other Income', type: 'income', iconName: 'coins', isCustom: false, ledgerType: 'farm' },
      
      // Family Categories
      { name: 'Groceries', type: 'expense', iconName: 'shopping-cart', isCustom: false, ledgerType: 'family' },
      { name: 'Health & Medical', type: 'expense', iconName: 'heart-pulse', isCustom: false, ledgerType: 'family' },
      { name: 'Education', type: 'expense', iconName: 'book', isCustom: false, ledgerType: 'family' },
      { name: 'Household', type: 'expense', iconName: 'home', isCustom: false, ledgerType: 'family' },
      { name: 'Personal Income', type: 'income', iconName: 'coins', isCustom: false, ledgerType: 'family' }
    ]);
  }
}




