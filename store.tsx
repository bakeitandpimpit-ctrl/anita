
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Ingredient, Recipe, Consumable, CakeBaseItem, Client, Order, AppSettings, Unit, PaymentStatus, ProductionStatus } from './types';

interface AppState {
  ingredients: Ingredient[];
  recipes: Recipe[];
  consumables: Consumable[];
  masses: CakeBaseItem[];
  fillings: CakeBaseItem[];
  coverings: CakeBaseItem[];
  clients: Client[];
  orders: Order[];
  settings: AppSettings;
  addIngredient: (item: Ingredient) => void;
  updateIngredient: (item: Ingredient) => void;
  deleteIngredient: (id: string) => void;
  addRecipe: (item: Recipe) => void;
  updateRecipe: (item: Recipe) => void;
  deleteRecipe: (id: string) => void;
  addConsumable: (item: Consumable) => void;
  updateConsumable: (item: Consumable) => void;
  deleteConsumable: (id: string) => void;
  addClient: (item: Client) => void;
  updateClient: (item: Client) => void;
  addOrder: (item: Order) => void;
  updateOrder: (item: Order) => void;
  deleteOrder: (id: string) => void;
  updateSettings: (item: AppSettings) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ingredients, setIngredients] = useState<Ingredient[]>(() => JSON.parse(localStorage.getItem('ingredients') || '[]'));
  const [recipes, setRecipes] = useState<Recipe[]>(() => JSON.parse(localStorage.getItem('recipes') || '[]'));
  const [consumables, setConsumables] = useState<Consumable[]>(() => JSON.parse(localStorage.getItem('consumables') || '[]'));
  const [masses, setMasses] = useState<CakeBaseItem[]>(() => JSON.parse(localStorage.getItem('masses') || '[]'));
  const [fillings, setFillings] = useState<CakeBaseItem[]>(() => JSON.parse(localStorage.getItem('fillings') || '[]'));
  const [coverings, setCoverings] = useState<CakeBaseItem[]>(() => JSON.parse(localStorage.getItem('coverings') || '[]'));
  const [clients, setClients] = useState<Client[]>(() => JSON.parse(localStorage.getItem('clients') || '[]'));
  const [orders, setOrders] = useState<Order[]>(() => JSON.parse(localStorage.getItem('orders') || '[]'));
  const [settings, setSettings] = useState<AppSettings>(() => JSON.parse(localStorage.getItem('settings') || '{"defaultLaborRate": 10, "defaultMarkup": 2}'));

  useEffect(() => {
    localStorage.setItem('ingredients', JSON.stringify(ingredients));
    localStorage.setItem('recipes', JSON.stringify(recipes));
    localStorage.setItem('consumables', JSON.stringify(consumables));
    localStorage.setItem('masses', JSON.stringify(masses));
    localStorage.setItem('fillings', JSON.stringify(fillings));
    localStorage.setItem('coverings', JSON.stringify(coverings));
    localStorage.setItem('clients', JSON.stringify(clients));
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('settings', JSON.stringify(settings));
  }, [ingredients, recipes, consumables, masses, fillings, coverings, clients, orders, settings]);

  const addIngredient = (item: Ingredient) => setIngredients([...ingredients, item]);
  const updateIngredient = (item: Ingredient) => setIngredients(ingredients.map(i => i.id === item.id ? item : i));
  const deleteIngredient = (id: string) => setIngredients(ingredients.filter(i => i.id !== id));

  const addRecipe = (item: Recipe) => setRecipes([...recipes, item]);
  const updateRecipe = (item: Recipe) => setRecipes(recipes.map(r => r.id === item.id ? item : r));
  const deleteRecipe = (id: string) => setRecipes(recipes.filter(r => r.id !== id));

  const addConsumable = (item: Consumable) => setConsumables([...consumables, item]);
  const updateConsumable = (item: Consumable) => setConsumables(consumables.map(c => c.id === item.id ? item : c));
  const deleteConsumable = (id: string) => setConsumables(consumables.filter(c => c.id !== id));

  const addClient = (item: Client) => setClients([...clients, item]);
  const updateClient = (item: Client) => setClients(clients.map(c => c.id === item.id ? item : c));

  const addOrder = (item: Order) => setOrders([...orders, item]);
  const updateOrder = (item: Order) => setOrders(orders.map(o => o.id === item.id ? item : o));
  const deleteOrder = (id: string) => setOrders(orders.filter(o => o.id !== id));

  const updateSettings = (item: AppSettings) => setSettings(item);

  return (
    <AppContext.Provider value={{
      ingredients, recipes, consumables, masses, fillings, coverings, clients, orders, settings,
      addIngredient, updateIngredient, deleteIngredient,
      addRecipe, updateRecipe, deleteRecipe,
      addConsumable, updateConsumable, deleteConsumable,
      addClient, updateClient,
      addOrder, updateOrder, deleteOrder,
      updateSettings
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
