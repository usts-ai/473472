import React from 'react';
import { motion } from 'framer-motion';

const CategorySection: React.FC = () => {
  const categories = [
    {
      id: 1,
      name: 'Fromages d\'exception',
      image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800&q=80',
      color: '#FF6F00',
    },
    {
      id: 2,
      name: 'Vins & Spiritueux',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80',
      color: '#E60023',
    },
    {
      id: 3,
      name: 'Charcuteries fines',
      image: 'https://images.unsplash.com/photo-1606914469633-bd39294ba743?w=800&q=80',
      color: '#4CAF50',
    },
    {
      id: 4,
      name: 'Épices & Condiments',
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80',
      color: '#FFC0CB',
    },
    {
      id: 5,
      name: 'Chocolats artisanaux',
      image: 'https://images.unsplash.com/photo-1606312619070-d48b4cbc6b3c?w=800&q=80',
      color: '#000000',
    },
    {
      id: 6,
      name: 'Produits de la mer',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
      color: '#00AEEF',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="categories" className="py-12 sm:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nos <span className="text-[#E60023]">catégories</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Explorez notre univers gastronomique à travers une sélection
            soignée de produits d'exception
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg"
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${category.color}20, transparent)`,
                  }}
                  whileHover={{ opacity: 0.8 }}
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <motion.h3
                  className="text-2xl font-bold text-white mb-2"
                  whileHover={{ x: 5 }}
                >
                  {category.name}
                </motion.h3>
                <motion.div
                  className="flex items-center text-white/90"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-sm mr-2">Découvrir</span>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CategorySection;
