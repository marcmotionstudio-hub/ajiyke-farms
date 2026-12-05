import { useSettings } from '../context/SettingsContext';
import { MessageCircle } from 'lucide-react';

export default function Footer() {
  const { settings } = useSettings();

  return (
    <footer className="bg-brand-green-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-bold tracking-tighter text-white">
              AJIY<span className="text-brand-orange">KE</span>
            </span>
            <p className="mt-4 text-sm text-gray-300 leading-relaxed max-w-xs">
              Quality farm products, made accessible. Discover our selection and experience convenient farm shopping.
            </p>
            <div className="flex gap-4 mt-6">
              {settings?.facebook_url && (
                <a href={settings.facebook_url} target="_blank" rel="noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-brand-orange transition-colors">
                  {/* Custom Facebook SVG to fix the lucide error */}
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              )}
              {settings?.whatsapp_number && (
                <a href={`https://wa.me/${settings.whatsapp_number.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-green-500 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-6 uppercase tracking-wider text-brand-orange">Explore</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/products" className="hover:text-white transition-colors">Products</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-6 uppercase tracking-wider text-brand-orange">Customer Service</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="/contact" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="/my-orders" className="hover:text-white transition-colors">Track Order</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-6 uppercase tracking-wider text-brand-orange">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href={`mailto:${settings?.contact_email}`} className="hover:text-white transition-colors">{settings?.contact_email || 'Email'}</a></li>
              <li><a href={`tel:${settings?.contact_phone}`} className="hover:text-white transition-colors">{settings?.contact_phone || 'Phone'}</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-green-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} AJIYKE Farms International. All rights reserved.</p>
          <p>Fresh from the farm. Quality you can trust.</p>
        </div>
      </div>
    </footer>
  );
}