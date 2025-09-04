import React from 'react';
import { motion } from 'framer-motion';

const ProductTable: React.FC = () => {
  // Données mockées pour les produits
  const products = [
    { 
      id: 1, 
      name: 'Module Gestion des Contacts',
      price: '499 €',
      sales: 125,
      status: 'Populaire',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80'
    },
    { 
      id: 2, 
      name: 'Module Facturation Avancée',
      price: '699 €',
      sales: 98,
      status: 'Nouveau',
      image: 'https://images.unsplash.com/photo-1567473030492-533b30c5494c?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80'
    },
    { 
      id: 3, 
      name: 'Module Rapports Statistiques',
      price: '349 €',
      sales: 87,
      status: 'Populaire',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80'
    },
    { 
      id: 4, 
      name: 'Module Intégration API',
      price: '599 €',
      sales: 64,
      status: 'Standard',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80'
    }
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            <th className="px-4 py-2">Produit</th>
            <th className="px-4 py-2 hidden sm:table-cell">Prix</th>
            <th className="px-4 py-2 hidden md:table-cell">Ventes</th>
            <th className="px-4 py-2">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {products.map((product, index) => (
            <motion.tr
              key={product.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              whileHover={{ backgroundColor: 'rgba(249, 250, 251, 0.8)' }}
              className="hover:bg-gray-50"
            >
              <td className="px-4 py-3">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-lg overflow-hidden mr-3 bg-gray-100 flex items-center justify-center">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="font-medium text-gray-800 truncate max-w-xs">
                    {product.name}
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 hidden sm:table-cell text-gray-600">
                {product.price}
              </td>
              <td className="px-4 py-3 hidden md:table-cell text-gray-600">
                {product.sales}
              </td>
              <td className="px-4 py-3">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                  product.status === 'Populaire' 
                    ? 'bg-green-100 text-green-800'
                    : product.status === 'Nouveau'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {product.status}
                </span>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
