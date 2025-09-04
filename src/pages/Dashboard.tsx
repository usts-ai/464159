import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import Chart from '../components/Chart';
import UserTable from '../components/UserTable';
import ProductTable from '../components/ProductTable';
import Footer from '../components/Footer';

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('dashboard');
  
  useEffect(() => {
    // Simuler un chargement
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Données mockées pour les statistiques
  const stats = [
    { id: 1, title: 'Utilisateurs', value: '128', icon: '👥', increase: '+12%', color: '#007BFF' },
    { id: 2, title: 'Produits', value: '745', icon: '📦', increase: '+5%', color: '#7B1FA2' },
    { id: 3, title: 'Factures', value: '93', icon: '📄', increase: '+8%', color: '#40E0D0' },
    { id: 4, title: 'Revenus', value: '12,450 €', icon: '💰', increase: '+15%', color: '#00C9FF' },
  ];
  
  // Données mockées pour le graphique
  const chartData = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'],
    datasets: [
      {
        name: 'Factures',
        data: [12, 19, 15, 25, 22, 30]
      },
      {
        name: 'Revenus',
        data: [5, 15, 10, 20, 35, 25]
      }
    ]
  };
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 0.5,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
          className="text-4xl text-blue-500 font-bold"
        >
          Chargement...
        </motion.div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header />
      
      <div className="flex flex-col md:flex-row flex-1">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        
        <main className="flex-1 p-4 md:p-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap items-center justify-between mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                Tableau de bord Odoo Studio
              </h1>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow-lg"
              >
                Nouveau Projet
              </motion.button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <StatCard
                    title={stat.title}
                    value={stat.value}
                    icon={stat.icon}
                    increase={stat.increase}
                    color={stat.color}
                  />
                </motion.div>
              ))}
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <motion.div
                className="lg:col-span-2 bg-white rounded-xl shadow-md overflow-hidden"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    Statistiques des Factures
                  </h2>
                  <div className="h-80">
                    <Chart data={chartData} />
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                className="bg-white rounded-xl shadow-md overflow-hidden"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    Répartition des Modules
                  </h2>
                  <div className="h-80 flex items-center justify-center">
                    {/* Placeholder pour le graphique en camembert */}
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-48 h-48 relative">
                        <div className="absolute inset-0 rounded-full border-8 border-blue-500 border-t-purple-600 border-r-teal-400 border-b-cyan-300" style={{ transform: 'rotate(45deg)' }}></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-lg font-bold text-gray-700">Modules</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <motion.div
                className="bg-white rounded-xl shadow-md overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-gray-800">
                      Utilisateurs Récents
                    </h2>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded-lg"
                    >
                      Voir Tous
                    </motion.button>
                  </div>
                  <UserTable />
                </div>
              </motion.div>
              
              <motion.div
                className="bg-white rounded-xl shadow-md overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              >
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-gray-800">
                      Produits Populaires
                    </h2>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-sm px-3 py-1 bg-purple-100 text-purple-700 rounded-lg"
                    >
                      Voir Tous
                    </motion.button>
                  </div>
                  <ProductTable />
                </div>
              </motion.div>
            </div>
            
            <motion.div
              className="bg-white rounded-xl shadow-md overflow-hidden mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Activités Récentes
                </h2>
                <div className="space-y-4">
                  {[1, 2, 3].map((_, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start p-3 hover:bg-gray-50 rounded-lg transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        index % 3 === 0 ? 'bg-blue-100 text-blue-600' : 
                        index % 3 === 1 ? 'bg-purple-100 text-purple-600' : 
                        'bg-teal-100 text-teal-600'
                      }`}>
                        {index % 3 === 0 ? '📄' : index % 3 === 1 ? '👤' : '📦'}
                      </div>
                      <div className="ml-4 flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {index % 3 === 0 ? 'Nouvelle facture créée' : 
                           index % 3 === 1 ? 'Nouvel utilisateur inscrit' : 
                           'Nouveau produit ajouté'}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          il y a {(index + 1) * 10} minutes
                        </p>
                      </div>
                      <span className="text-sm text-blue-600 font-medium">
                        Voir
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
