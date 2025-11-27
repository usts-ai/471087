import React from 'react';
import { motion } from 'framer-motion';

const ParkingSection: React.FC = () => {
  const features = [
    {
      icon: '🔒',
      title: 'Sécurisé 24/7',
      description: 'Surveillance continue et accès contrôlé',
    },
    {
      icon: '📍',
      title: 'Emplacement Privilégié',
      description: 'À proximité immédiate du départ du semi-marathon',
    },
      {
      icon: '💰',
      title: 'Tarifs Préférentiels',
      description: 'Réservez maintenant et économisez jusqu\'à 40%',
    },
    {
      icon: '⏰',
      title: 'Réservation Rapide',
      description: 'Réservez en quelques clics, confirmation instantanée',
    },
  ];

  return (
    <section id="parking" className="py-20 bg-gradient-to-br from-[#4CAF50] to-[#2E7D32] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Parking{' '}
              <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Sécurisé
              </span>
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Réservez votre place de parking sécurisée pour votre vélo lors du
              semi-marathon. Profitez d'un emplacement privilégié et d'une
              tranquillité d'esprit totale.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#2E7D32] rounded-full font-bold text-lg shadow-2xl hover:bg-gray-100 transition-colors"
            >
              Réserver maintenant
            </motion.button>
          </motion.div>

          {/* Right Content - Features Grid */}
          <div className="grid grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/80 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pricing Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-12 max-w-2xl mx-auto bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20"
        >
          <div className="text-center">
            <div className="text-5xl font-bold text-white mb-2">
              15€<span className="text-2xl">/jour</span>
            </div>
            <p className="text-white/80 mb-6">
              Tarif spécial semi-marathon - Réservez avant le 15 mars et
              économisez 40%
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white/90">
              <span className="px-4 py-2 bg-white/20 rounded-full">
                ✓ Réservation flexible
              </span>
              <span className="px-4 py-2 bg-white/20 rounded-full">
                ✓ Annulation gratuite
              </span>
              <span className="px-4 py-2 bg-white/20 rounded-full">
                ✓ Support 24/7
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ParkingSection;
