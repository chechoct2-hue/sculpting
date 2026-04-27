'use client'

import React, { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { motion, AnimatePresence } from 'motion/react'
import { Search, Filter } from 'lucide-react'
import Image from 'next/image'

// Mock Data
const PRODUCTS = [
  { id: 1, name: 'Figura San Miguel Arcángel', category: 'Arte Sagrado', price: '$250,000 COP', image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=500' },
  { id: 2, name: 'Retrato Pareja Aniversario', category: 'Memories', price: '$180,000 COP', image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=500' },
  { id: 3, name: 'Goku Super Saiyan 3D', category: 'Temáticas', price: '$320,000 COP', image: 'https://images.unsplash.com/photo-1606558458022-de18f97203b8?auto=format&fit=crop&q=80&w=500' },
  { id: 4, name: 'Virgen de Guadalupe', category: 'Arte Sagrado', price: '$220,000 COP', image: 'https://images.unsplash.com/photo-1559828458-1f19d266e74f?auto=format&fit=crop&q=80&w=500' },
  { id: 5, name: 'Mascota Golden Retriever', category: 'Memories', price: '$150,000 COP', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=500' },
  { id: 6, name: 'Casco Iron Man Mark V', category: 'Temáticas', price: '$400,000 COP', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=500' },
  { id: 7, name: 'Familia 4 Personas', category: 'Memories', price: '$350,000 COP', image: 'https://images.unsplash.com/photo-1529156069898-49953eb1b5ce?auto=format&fit=crop&q=80&w=500' },
  { id: 8, name: 'Cruz Decorativa Moderna', category: 'Arte Sagrado', price: '$120,000 COP', image: 'https://images.unsplash.com/photo-1621644795325-a4bba89196b0?auto=format&fit=crop&q=80&w=500' },
]

const CATEGORIES = ['Todos', 'Memories', 'Arte Sagrado', 'Temáticas']

export default function CatalogoPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />
      
      {/* Header Catalog */}
      <div className="pt-32 pb-16 px-6 md:px-14 bg-ink relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet/20 via-transparent to-mint/20 opacity-50 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center">
          <h1 className="font-syne font-extrabold text-white text-4xl md:text-6xl mb-4">
            Catálogo de <span className="bg-clip-text text-transparent bg-gradient-to-r from-mint to-violet">Creaciones</span>
          </h1>
          <p className="font-dm text-white/70 max-w-2xl mb-10 text-lg">
            Explora las diferentes piezas hechas a medida gracias a la tecnología 3D. Filtra por categoría o busca tu pieza ideal.
          </p>

          {/* Search Bar */}
          <div className="relative w-full max-w-2xl">
            <input 
              type="text" 
              placeholder="Buscar por nombre, figura, memoria..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/10 border border-white/20 text-white placeholder-white/50 rounded-full py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-mint transition-all backdrop-blur-md"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/50" size={24} />
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-14 py-16">
        
        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex items-center gap-2 overflow-x-auto w-full pb-2 md:pb-0 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full font-dm font-medium transition-all ${
                  selectedCategory === cat 
                    ? 'bg-ink text-white shadow-lg' 
                    : 'bg-white text-ink border border-ink/10 hover:border-ink/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-2 text-ink-soft cursor-pointer hover:text-ink font-dm font-medium whitespace-nowrap">
            <Filter size={20} />
            Mis Filtros Adicionales
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence>
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={product.id}
                  className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-ink/5"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-cream-2">
                    <Image 
                      src={product.image} 
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <button className="w-full bg-white text-ink font-syne font-bold py-3 rounded-xl hover:bg-mint transition-colors">
                        Ver Detalles
                      </button>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="text-xs font-dm font-bold text-violet mb-2 uppercase tracking-wide">
                      {product.category}
                    </div>
                    <h3 className="font-syne font-bold text-ink text-lg leading-tight mb-2 flex-1">
                      {product.name}
                    </h3>
                    <div className="font-dm text-ink-mid font-medium">
                      {product.price}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-20 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-cream-2 rounded-full flex items-center justify-center mb-4">
                  <Search className="text-ink-soft/50" />
                </div>
                <h3 className="font-syne font-bold text-2xl text-ink mb-2">No se encontraron resultados</h3>
                <p className="font-dm text-ink-soft">Intenta ajustar tu búsqueda o categoría seleccionada.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </div>
  )
}
