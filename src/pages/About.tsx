export default function About() {
  return (
    <div className="bg-brand-bg min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-green-dark mb-6">
          Bringing quality farm products closer to you.
        </h1>
        <p className="text-brand-muted text-lg leading-relaxed">
          At AJIYKE Farms International, we believe buying farm products should be simple, transparent, and convenient. We bring together the best agricultural products for households, individuals, and businesses.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80" alt="AJIYKE Farm" className="rounded-3xl shadow-xl" />
        <div>
          <h2 className="text-3xl font-bold text-brand-green-dark mb-6">Our Commitment</h2>
          <p className="text-brand-text leading-relaxed mb-6">
            Our goal is to make it easier for customers to discover our products, enquire about availability, and place orders. We are dedicated to maintaining the highest standards of quality.
          </p>
          <p className="text-brand-text leading-relaxed">
            From our farm to your table, we ensure every product meets our strict quality checks so you can feed your family with confidence.
          </p>
        </div>
      </div>
    </div>
  );
}