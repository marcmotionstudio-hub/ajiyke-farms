export default function Footer() {
  return (
    <footer className="bg-brand-green-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-bold tracking-tighter text-white">
              AJIY<span className="text-brand-orange">KE</span>
            </span>
            <p className="mt-4 text-sm text-gray-300 leading-relaxed max-w-xs">
              Quality farm products, made accessible. Discover our selection and experience convenient farm shopping.
            </p>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-sm font-semibold mb-6 uppercase tracking-wider text-brand-orange">Explore</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#categories" className="hover:text-white transition-colors">Categories</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Our Products</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-6 uppercase tracking-wider text-brand-orange">Customer Service</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ordering</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Delivery Information</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-6 uppercase tracking-wider text-brand-orange">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">WhatsApp</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Phone</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Email</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} AJIYKE Farms International. All rights reserved.</p>
          <p>Fresh from the farm. Quality you can trust.</p>
        </div>
      </div>
    </footer>
  );
}