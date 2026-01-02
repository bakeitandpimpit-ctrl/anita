

import React, { useState } from 'react';
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import { LayoutDashboard, UtensilsCrossed, Package, Users, Calendar, Image as ImageIcon, Settings, ShoppingCart, List } from 'lucide-react';
import { AppProvider } from './store';

// Pages
import Dashboard from './pages/Dashboard';
import Ingredients from './pages/Ingredients';
import Recipes from './pages/Recipes';
import Consumables from './pages/Consumables';
import Clients from './pages/Clients';
import Orders from './pages/Orders';
import CalendarPage from './pages/CalendarPage';
import Portfolio from './pages/Portfolio';
import ShoppingList from './pages/ShoppingList';
// Removed redundant comment
// Corrected import: SettingsPage is a named export, not a default.
// Fix: Changed import to a named import as SettingsPage is now a named export.
import { SettingsPage } from './pages/Settings';

// Custom Cake Icon matching the provided image
const CakeLogo = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    fill="currentColor" 
    className={className}
    aria-hidden="true"
  >
    {/* 3 dollops on top */}
    <path d="M35,30 c0-6,5-10,9-10 s9,4,9,10 c0,6-9,10-9,10 s-9-4-9-10 Z" />
    <path d="M50,30 c0-6,5-10,9-10 s9,4,9,10 c0,6-9,10-9,10 s-9-4-9-10 Z" />
    <path d="M65,30 c0-6,5-10,9-10 s9,4,9,10 c0,6-9,10-9,10 s-9-4-9-10 Z" />
    
    {/* Right and Bottom Frame */}
    <path d="M21.5,37 h57 v46 h-57 v-3 h54 v-40 h-54 Z" />
    
    {/* 3 Layers */}
    <rect x="21.5" y="44" width="50" height="8.5" />
    <rect x="21.5" y="57" width="50" height="8.5" />
    <rect x="21.5" y="70" width="50" height="8.5" />
  </svg>
);

interface SidebarLinkProps {
  to: string;
  icon: any;
  children: React.ReactNode;
}

const SidebarLink: React.FC<SidebarLinkProps> = ({ to, icon: Icon, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        isActive ? 'bg-[#A259FF] text-white shadow-lg shadow-[#A259FF]/20' : 'text-gray-500 hover:bg-gray-100'
      }`
    }
  >
    <Icon size={20} />
    <span className="font-medium">{children}</span>
  </NavLink>
);

const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <div className="flex min-h-screen bg-[#F5F5F5]">
          {/* Desktop Sidebar */}
          <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-100 p-6 fixed h-full overflow-y-auto">
            <div className="flex items-center gap-2 mb-10 px-2">
              <div className="w-10 h-10 bg-[#A259FF] rounded-xl flex items-center justify-center text-white p-1">
                <CakeLogo size={28} />
              </div>
              <h1 className="text-xl font-bold text-gray-800 tracking-tight">CakeFlow <span className="text-[#A259FF]">Pro</span></h1>
            </div>

            <nav className="flex flex-col gap-1">
              <SidebarLink to="/" icon={LayoutDashboard}>Dashboard</SidebarLink>
              <SidebarLink to="/orders" icon={ShoppingCart}>Encomendas</SidebarLink>
              <SidebarLink to="/calendar" icon={Calendar}>Calendário</SidebarLink>
              <SidebarLink to="/shopping-list" icon={List}>Lista de Compras</SidebarLink>
              <div className="mt-6 mb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Gestão</div>
              <SidebarLink to="/recipes" icon={UtensilsCrossed}>Receitas</SidebarLink>
              <SidebarLink to="/ingredients" icon={Package}>Ingredientes</SidebarLink>
              <SidebarLink to="/consumables" icon={Package}>Consumíveis</SidebarLink>
              <SidebarLink to="/clients" icon={Users}>Clientes</SidebarLink>
              <SidebarLink to="/portfolio" icon={ImageIcon}>Portfólio</SidebarLink>
              <SidebarLink to="/settings" icon={Settings}>Definições</SidebarLink>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 md:ml-64 pb-24 md:pb-10">
            <div className="max-w-7xl mx-auto p-4 md:p-8">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/calendar" element={<CalendarPage />} />
                <Route path="/shopping-list" element={<ShoppingList />} />
                <Route path="/recipes" element={<Recipes />} />
                <Route path="/ingredients" element={<Ingredients />} />
                <Route path="/consumables" element={<Consumables />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/portfolio" element={<Portfolio />} />
                {/* Fix: Use SettingsPage component */}
                <Route path="/settings" element={<SettingsPage />} />
              </Routes>
            </div>
          </main>

          {/* Mobile Navigation */}
          <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-2 py-3 flex justify-around items-center z-50">
            <NavLink to="/" className={({ isActive }) => `p-2 rounded-lg ${isActive ? 'text-[#A259FF]' : 'text-gray-400'}`}>
              <LayoutDashboard size={24} />
            </NavLink>
            <NavLink to="/orders" className={({ isActive }) => `p-2 rounded-lg ${isActive ? 'text-[#A259FF]' : 'text-gray-400'}`}>
              <ShoppingCart size={24} />
            </NavLink>
            <NavLink to="/calendar" className={({ isActive }) => `p-2 rounded-lg ${isActive ? 'text-[#A259FF]' : 'text-gray-400'}`}>
              <Calendar size={24} />
            </NavLink>
            <NavLink to="/shopping-list" className={({ isActive }) => `p-2 rounded-lg ${isActive ? 'text-[#A259FF]' : 'text-gray-400'}`}>
              <List size={24} />
            </NavLink>
            <NavLink to="/portfolio" className={({ isActive }) => `p-2 rounded-lg ${isActive ? 'text-[#A259FF]' : 'text-gray-400'}`}>
              <ImageIcon size={24} />
            </NavLink>
          </nav>
        </div>
      </HashRouter>
    </AppProvider>
  );
};

export default App;