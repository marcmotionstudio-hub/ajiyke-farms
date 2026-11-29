import { Link } from 'react-router-dom';

const categories = [
  { name: "Poultry", slug: "poultry", image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=800&q=80", desc: "Chicken, turkeys, and more." },
  { name: "Eggs", slug: "eggs", image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=800&q=80", desc: "Farm-fresh eggs collected daily." },
  { name: "Farm Produce", slug: "produce", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80", desc: "Fresh vegetables and fruits." },
  { name: "Livestock", slug: "livestock", image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=800&q=80", desc: "Goats, cows, and other animals." },
];

export default function Categories() {
  return (
    <div className="bg-brand-bg min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green-light text-brand-green text-xs font-bold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
            Browse AJIYKE
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-green-dark mb-4">
            Our Categories
          </h1>
          <p className="text-brand-muted max-w-2xl mx-auto">
            Explore our wide range of high-quality farm products, grouped for your convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <Link 
              key={cat.slug} 
              to={`/products?category=${cat.slug}`} 
              className="group relative rounded-3xl overflow-hidden aspect-[16/9] md:aspect-[21/9] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <h2 className="text-3xl font-bold text-white mb-2 group-hover:text-brand-orange transition-colors">{cat.name}</h2>
                <p className="text-gray-200 text-sm md:text-base">{cat.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}