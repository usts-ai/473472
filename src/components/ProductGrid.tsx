import React from 'react';
import { motion } from 'framer-motion';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const ProductGrid: React.FC = () => {
  const products: Product[] = [
    {
      id: 1,
      name: 'Comté AOP 24 mois',
      description: 'Fromage affiné dans les caves du Jura',
      price: 28.90,
      image: 'https://images.unsplash.com/photo-1618164436269-4f3e5e5c5b5b?w=600&q=80',
      category: 'Fromages',
    },
    {
      id: 2,
      name: 'Saucisson sec artisanal',
      description: 'Fabriqué selon les traditions françaises',
      price: 18.50,
      image: 'https://images.unsplash.com/photo-1606914469633-bd39294ba743?w=600&q=80',
      category: 'Charcuteries',
    },
    {
      id: 3,
      name: 'Huile d\'olive extra vierge',
      description: 'Première pression à froid, origine Provence',
      price: 24.90,
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80',
      category: 'Condiments',
    },
    {
      id: 4,
      name: 'Champagne brut millésimé',
      description: 'Grand cru, élevé 5 ans sur lies',
      price: 89.00,
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80',
      category: 'Vins',
    },
    {
      id: 5,
      name: 'Truffes noires fraîches',
      description: 'Tuber melanosporum, origine Périgord',
      price: 195.00,
      image: 'https://images.unsplash.com/photo-1606914469633-bd39294ba743?w=600&q=80',
      category: 'Produits rares',
    },
    {
      id: 6,
      name: 'Chocolats fins belges',
      description: 'Assortiment de 24 pralines artisanales',
      price: 32.00,
      image: 'https://images.unsplash.com/photo-1606312619070-d48b4cbc6b3c?w=600&q=80',
      category: 'Chocolats',
    },
    {
      id: 7,
      name: 'Foie gras entier mi-cuit',
      description: 'Canard du Sud-Ouest, label rouge',
      price: 45.90,
      image: 'https://images.unsplash.com/photo-1606914469633-bd39294ba743?w=600&q=80',
      category: 'Produits rares',
    },
    {
      id: 8,
      name: 'Miel de lavande bio',
      description: 'Récolté en Provence, pot de 500g',
      price: 16.50,
      image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80',
      category: 'Condiments',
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
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="produits" className="py-12 sm:py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nos <span className="text-[#E60023]">produits</span> phares
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Une sélection rigoureuse de produits d'exception pour votre plus
            grand plaisir
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-2xl shadow-md overflow-hidden group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <motion.div
                  className="absolute top-4 right-4 bg-[#E60023] text-white px-3 py-1 rounded-full text-xs font-semibold"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                >
                  {product.category}
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#E60023]">
                    {product.price.toFixed(2)} €
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-[#E60023] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#C5001E] transition-colors"
                  >
                    Ajouter
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;
