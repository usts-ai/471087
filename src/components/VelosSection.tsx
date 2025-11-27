import React from 'react';
import { motion } from 'framer-motion';

interface Velo {
  id: number;
  name: string;
  color: string;
  price: number;
  originalPrice: number;
  image: string;
}

const VelosSection: React.FC = () => {
  const velos: Velo[] = [
    {
      id: 1,
      name: 'Vélo Électrique Flash',
      color: 'Rouge Éclatant',
      price: 899,
      originalPrice: 1299,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600&h=600&fit=crop',
    },
    {
      id: 2,
      name: 'Vélo Urbain Neon',
      color: 'Vert Fluorescent',
      price: 649,
      originalPrice: 899,
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=600&fit=crop',
    },
    {
      id: 3,
      name: 'Vélo Sportif Turbo',
      color: 'Bleu Électrique',
      price: 799,
      originalPrice: 1099,
      image: 'https://images.unsplash.com/photo-1502744688674-c619d1586c51?w=600&h=600&fit=crop',
    },
    {
      id: 4,
      name: 'Vélo Vintage Pop',
      color: 'Rose Poudré',
      price: 549,
      originalPrice: 749,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600&h=600&fit=crop',
    },
  ];

  return (
    <section id="velos" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nos Nouveaux Vélos{' '}
            <span className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">
              Colorés
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez notre collection exclusive de vélos aux couleurs vibrantes,
            parfaits pour briller lors de votre semi-marathon
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {velos.map((velo, index) => (
            <motion.div
              key={velo.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group"
            >
              <div className="relative overflow-hidden">
                <motion.img
                  src={velo.image}
                  alt={velo.name}
                  className="w-full h-64 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  className="absolute top-4 right-4 bg-[#E60023] text-white px-3 py-1 rounded-full text-sm font-bold"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, type: 'spring' }}
                >
                  NOUVEAU
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{velo.name}</h3>
                <p className="text-gray-600 mb-4">{velo.color}</p>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-[#E60023]">
                      {velo.price}€
                    </span>
                    <span className="text-gray-400 line-through ml-2">
                      {velo.originalPrice}€
                    </span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white rounded-full font-semibold hover:shadow-lg transition-shadow"
                >
                  Voir les détails
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VelosSection;
