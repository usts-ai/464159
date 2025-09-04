import React from 'react';
import { motion } from 'framer-motion';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    { id: 'dashboard', icon: '📊', label: 'Tableau de bord' },
    { id: 'users', icon: '👥', label: 'Utilisateurs' },
    { id: 'products', icon: '📦', label: 'Produits' },
    { id: 'invoices', icon: '📄', label: 'Factures' },
    { id: 'reports', icon: '📈', label: 'Rapports' },
    { id: 'settings', icon: '⚙️', label: 'Paramètres' },
  ];

  return (
    <aside className="bg-gray-800 text-gray-100 w-full md:w-64 flex-shrink-0 overflow-y-auto">
      <div className="p-4 md:p-6">
        <div className="hidden md:block mb-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg mr-3">
              <span className="text-2xl">🚀</span>
            </div>
            <div>
              <h2 className="font-bold text-xl">Odoo Studio</h2>
              <p className="text-gray-400 text-xs">Gestionnaire d'application</p>
            </div>
          </motion.div>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xs uppercase text-gray-500 font-semibold mb-3 md:px-3">Menu principal</h3>
          <nav>
            <ul className="space-y-1">
              {menuItems.slice(0, 4).map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <button
                    onClick={() => setActiveSection(item.id)}
                    className={`flex items-center w-full px-3 py-2 rounded-lg transition-colors ${
                      activeSection === item.id 
                        ? 'bg-gradient-to-r from-blue-700 to-purple-800 text-white'
                        : 'text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <span className="mr-3">{item.icon}</span>
                    <span>{item.label}</span>
                    {activeSection === item.id && (
                      <motion.span
                        className="ml-auto h-2 w-2 rounded-full bg-blue-400"
                        layoutId="activeIndicator"
                      />
                    )}
                  </button>
                </motion.li>
              ))}
            </ul>
          </nav>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xs uppercase text-gray-500 font-semibold mb-3 md:px-3">Administration</h3>
          <nav>
            <ul className="space-y-1">
              {menuItems.slice(4).map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                >
                  <button
                    onClick={() => setActiveSection(item.id)}
                    className={`flex items-center w-full px-3 py-2 rounded-lg transition-colors ${
                      activeSection === item.id 
                        ? 'bg-gradient-to-r from-blue-700 to-purple-800 text-white'
                        : 'text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <span className="mr-3">{item.icon}</span>
                    <span>{item.label}</span>
                    {activeSection === item.id && (
                      <motion.span
                        className="ml-auto h-2 w-2 rounded-full bg-blue-400"
                        layoutId="activeIndicator2"
                      />
                    )}
                  </button>
                </motion.li>
              ))}
            </ul>
          </nav>
        </div>
        
        <div className="hidden md:block mt-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="p-4 bg-gray-700 rounded-xl"
          >
            <h4 className="font-medium text-sm mb-2">Besoin d'aide ?</h4>
            <p className="text-gray-400 text-xs mb-3">
              Consultez notre centre d'assistance pour des guides détaillés sur Odoo Studio.
            </p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm rounded-lg"
            >
              Centre d'aide
            </motion.button>
          </motion.div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
