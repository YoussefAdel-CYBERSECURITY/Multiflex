'use client'

import { useState } from 'react'
import Link from 'next/link'

// Mock helmet data
const helmets = [
  { id: 1, name: 'Carbon Fiber Pro', price: 599, category: 'full-face', brand: 'ProRider', rating: 4.8, inStock: true },
  { id: 2, name: 'Street Rider X', price: 299, category: 'modular', brand: 'UrbanGear', rating: 4.5, inStock: true },
  { id: 3, name: 'Adventure Max', price: 449, category: 'adventure', brand: 'TrailBlaze', rating: 4.7, inStock: true },
  { id: 4, name: 'Urban Lite', price: 199, category: 'open-face', brand: 'CityRide', rating: 4.3, inStock: true },
  { id: 5, name: 'Racing Elite', price: 799, category: 'full-face', brand: 'SpeedDemon', rating: 4.9, inStock: false },
  { id: 6, name: 'Touring Comfort', price: 399, category: 'modular', brand: 'LongRide', rating: 4.6, inStock: true },
  { id: 7, name: 'Off-Road Beast', price: 549, category: 'adventure', brand: 'MudMaster', rating: 4.7, inStock: true },
  { id: 8, name: 'Classic Cruiser', price: 249, category: 'open-face', brand: 'Vintage', rating: 4.4, inStock: true },
]

const categories = ['all', 'full-face', 'modular', 'adventure', 'open-face']
const brands = ['all', 'ProRider', 'UrbanGear', 'TrailBlaze', 'CityRide', 'SpeedDemon', 'LongRide', 'MudMaster', 'Vintage']

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [priceRange, setPriceRange] = useState([0, 1000])

  // Filter helmets
  let filteredHelmets = helmets.filter(helmet => {
    const categoryMatch = selectedCategory === 'all' || helmet.category === selectedCategory
    const brandMatch = selectedBrand === 'all' || helmet.brand === selectedBrand
    const priceMatch = helmet.price >= priceRange[0] && helmet.price <= priceRange[1]
    return categoryMatch && brandMatch && priceMatch
  })

  // Sort helmets
  if (sortBy === 'price-low') {
    filteredHelmets.sort((a, b) => a.price - b.price)
  } else if (sortBy === 'price-high') {
    filteredHelmets.sort((a, b) => b.price - a.price)
  } else if (sortBy === 'rating') {
    filteredHelmets.sort((a, b) => b.rating - a.rating)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Shop Helmets</h1>
          <p className="text-gray-600">Discover our complete collection of premium motorcycle helmets</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Filters</h2>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Category</h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <label key={category} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === category}
                        onChange={() => setSelectedCategory(category)}
                        className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="ml-2 text-gray-700 capitalize">{category.replace('-', ' ')}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Brand</h3>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  {brands.map(brand => (
                    <option key={brand} value={brand}>
                      {brand === 'all' ? 'All Brands' : brand}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSelectedCategory('all')
                  setSelectedBrand('all')
                  setPriceRange([0, 1000])
                }}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg font-medium transition"
              >
                Reset Filters
              </button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <p className="text-gray-600">
                Showing <span className="font-semibold">{filteredHelmets.length}</span> products
              </p>
              <div className="flex items-center gap-2">
                <label className="text-gray-700 font-medium">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Products */}
            {filteredHelmets.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-xl text-gray-600">No helmets found matching your filters.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all')
                    setSelectedBrand('all')
                    setPriceRange([0, 1000])
                  }}
                  className="mt-4 text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredHelmets.map((helmet) => (
                  <Link
                    key={helmet.id}
                    href={`/helmets/${helmet.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition group"
                  >
                    <div className="bg-gray-100 aspect-square flex items-center justify-center">
                      <div className="text-gray-400 text-6xl">🪖</div>
                    </div>
                    <div className="p-4">
                      {!helmet.inStock && (
                        <span className="inline-block bg-red-100 text-red-700 text-xs px-2 py-1 rounded mb-2">
                          Out of Stock
                        </span>
                      )}
                      <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-indigo-600 transition">
                        {helmet.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{helmet.brand}</p>
                      <div className="flex items-center mb-2">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm text-gray-600 ml-1">{helmet.rating}</span>
                      </div>
                      <p className="text-xl font-bold text-indigo-600">${helmet.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
