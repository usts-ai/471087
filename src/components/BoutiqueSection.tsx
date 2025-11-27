import React from 'react';
import { motion } from 'framer-motion';

interface Produit {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
}

const BoutiqueSection: React.FC = () => {
  const produits: Produit[] = [
    {
      id: 1,
      name: 'T-shirt Technique Flash',
      category: 'Haut',
      price: 39,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
      badge: 'Tendance',
    },
    {
      id: 2,
      name: 'Short de Course Pro',
      category: 'Bas',
      price: 45,
      image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&h=600&fit=crop',
    },
    {
      id: 3,
      name: 'Veste Windbreaker',
      category: 'Veste',
      price: 79,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop',
      badge: 'Nouveau',
    },
    {
      id: 4,
      name: 'Chaussures Running',
      category: 'Chaussures',
      price: 129,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop',
    },
    {
      id: 5,
      name: 'Casque Aérodynamique',
      category: 'Accessoire',
      price: 89,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop',
    },
    {
      id: 6,
      name: 'Gants Performance',
      category: 'Accessoire',
      price: 25,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop',
    },
  ];

  const categories = ['Tous', 'Haut', 'Bas', 'Veste', 'Chaussures', 'Accessoire'];
  const [selectedCategory, setSelectedCategory] = React.useState('Tous');

  const filteredProduits =
    selectedCategory === 'Tous'
      ? produits
      : produits.filter((p) => p.category === selectedCategory);

  return (
    <section id="boutique" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Boutique{' '}
            <span className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">
              Vêtements
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Complétez votre look avec notre collection de vêtements tendance,
            parfaitement assortis à nos vélos colorés
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProduits.map((produit, index) => (
            <motion.div
              key={produit.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group"
            >
              <div className="relative overflow-hidden">
                <motion.img
                  src={produit.image}
                  alt={produit.name}
                  className="w-full h-64 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                {produit.badge && (
                  <div className="absolute top-4 left-4 bg-[#E60023] text-white px-3 py-1 rounded-full text-xs font-bold">
                    {produit.badge}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <motion.button
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute bottom-4 right-4 bg-white text-[#E60023] px-4 py-2 rounded-full font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Voir détails
                </motion.button>
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-1">{produit.category}</p>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {produit.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#E60023]">
                    {produit.price}€
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="px-4 py-2 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white rounded-full text-sm font-semibold"
                  >
                    Ajouter
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BoutiqueSection;
