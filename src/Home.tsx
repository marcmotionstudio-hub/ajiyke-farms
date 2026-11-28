export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green-light text-brand-green text-sm font-semibold mb-8">
          <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
          Welcome to AJIYKE Farm
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-brand-green-dark mb-6 max-w-4xl">
          Fresh from the farm. <br className="hidden md:block"/>
          <span className="text-brand-orange">Quality you can trust.</span>
        </h1>
        
        <p className="text-brand-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Discover quality farm products carefully selected for your home and business. From fresh poultry to other agricultural essentials, AJIYKE brings the farm closer to you.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-8 py-3.5 bg-brand-orange text-white font-medium rounded-md hover:bg-orange-600 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5">
            Explore Products
          </button>
          <button className="px-8 py-3.5 bg-white text-brand-text border border-brand-border font-medium rounded-md hover:bg-gray-50 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5">
            Discover AJIYKE
          </button>
        </div>
      </section>
    </div>
  );
}