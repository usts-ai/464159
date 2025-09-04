import React from 'react';
import { motion } from 'framer-motion';

const UserTable: React.FC = () => {
  // Données mockées pour les utilisateurs
  const users = [
    { 
      id: 1, 
      name: 'Marie Dupont', 
      email: 'marie@entreprise.fr', 
      role: 'Admin', 
      status: 'Actif',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=100&h=100&q=80'
    },
    { 
      id: 2, 
      name: 'Jean Martin', 
      email: 'jean@entreprise.fr', 
      role: 'Manager', 
      status: 'Actif',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=100&h=100&q=80'
    },
    { 
      id: 3, 
      name: 'Sophie Moreau', 
      email: 'sophie@entreprise.fr', 
      role: 'Utilisateur', 
      status: 'Inactif',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=100&h=100&q=80'
    },
    { 
      id: 4, 
      name: 'Lucas Bernard', 
      email: 'lucas@entreprise.fr', 
      role: 'Développeur', 
      status: 'Actif',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=100&h=100&q=80'
    }
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            <th className="px-4 py-2">Utilisateur</th>
            <th className="px-4 py-2 hidden sm:table-cell">Rôle</th>
            <th className="px-4 py-2 hidden md:table-cell">Status</th>
            <th className="px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {users.map((user, index) => (
            <motion.tr
              key={user.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              whileHover={{ backgroundColor: 'rgba(249, 250, 251, 0.8)' }}
              className="hover:bg-gray-50"
            >
              <td className="px-4 py-3">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full overflow-hidden mr-3">
                    <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-800">{user.name}</div>
                    <div className="text-xs text-gray-500">{user.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 hidden sm:table-cell">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                  user.role === 'Admin' 
                    ? 'bg-purple-100 text-purple-800'
                    : user.role === 'Manager'
                    ? 'bg-blue-100 text-blue-800'
                    : user.role === 'Développeur'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {user.role}
                </span>
              </td>
              <td className="px-4 py-3 hidden md:table-cell">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                  user.status === 'Actif'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {user.status}
                </span>
              </td>
              <td className="px-4 py-3 text-right">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-blue-600 hover:text-blue-900 font-medium text-sm"
                >
                  Éditer
                </motion.button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
