import Link from 'next/link'
import { notFound } from 'next/navigation'

// Mock data
const categoryData: Record<string, { name: string; description: string; helmets: any[] }> = {
  'full-face': {
    name: 'Full Face Helmets',
    description: 'Maximum protection with complete coverage for racing and sport riding',
    helmets: [
      { id: 1, name: 'Carbon Fiber Pro', price: 599, brand: 'ProRider', rating: 4.8 },
      { id: 5, name: 'Racing Elite', price: 799, brand: 'SpeedDemon', rating: 4.9 },
    ]
  },
  'modular': {
    name: 'Modular Helmets',
    description: 'Versatile flip-up design combining convenience with protection',
    helmets: [
      { id: 2, name: 'Street Rider X', price: 299, brand: 'UrbanGear', rating: 4.5 },
      { id: 6, name: 'Touring Comfort', price: 399, brand: 'LongRide', rating: 4.6 },
    ]
  },
  'adventure': {
    name: 'Adventure Helmets',
    description: 'Built for on-road and off-road versatility',
    helmets: [
      { id: 3, name: 'Adventure Max', price: 449, brand: 'TrailBlaze', rating: 4.7 },
      { id: 7, name: 'Off-Road Beast', price: 549, brand: 'MudMaster', rating: 4.7 },
    ]
  },
  'open-face': {
    name: 'Open Face Helmets',
    description: 'Classic style with enhanced visibility and airflow',
    helmets: [
      { id: 4, name: 'Urban Lite', price: 199, brand: 'CityRide', rating: 4.3 },
      { id: 8, name: 'Classic Cruiser', price: 249, brand: 'Vintage', rating: 4.4 },
    ]
  }
}

export default function CategoryPage({ params }: { params: { categorySlug: string } }) {
  const category = categoryData[params.categorySlug]

  if (!category) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm">
          <Link href="/" className="text-indigo-600 hover:text-indigo-700">Home</Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link href="/shop" className="text-indigo-600 hover:text-indigo-700">Shop</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-600">{category.name}</span>
        </nav>

        {/* Category Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{category.name}</h1>
          <p className="text-xl text-gray-600">{category.description}</p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {category.helmets.map((helmet) => (
            <Link
              key={helmet.id}
              href={`/helmets/${helmet.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition group"
            >
              <div className="bg-gray-100 aspect-square flex items-center justify-center">
                <div className="text-gray-400 text-6xl">🪖</div>
              </div>
              <div className="p-4">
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

        {/* Category Info */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About {category.name}</h2>
          <p className="text-gray-700 leading-relaxed">
            Our {category.name.toLowerCase()} are designed with the latest safety technology and premium materials. 
            Each helmet undergoes rigorous testing to meet international safety standards including DOT, ECE, and SNELL certifications.
          </p>
        </div>
      </div>
    </div>
  )
}

// Generate static params for all categories
export async function generateStaticParams() {
  return Object.keys(categoryData).map((slug) => ({
    categorySlug: slug,
  }))
}
