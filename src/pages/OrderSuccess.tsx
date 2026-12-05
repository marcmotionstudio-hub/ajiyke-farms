import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export default function OrderSuccess() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 bg-brand-bg text-center">
      <CheckCircle2 className="w-24 h-24 text-brand-green mb-6" />
      <h2 className="text-4xl font-bold text-brand-green-dark mb-4">Order Received!</h2>
      <p className="text-brand-muted mb-8 max-w-md text-lg">
        Thank you for shopping with AJIYKE Farms. We have received your order and will contact you shortly to confirm delivery details.
      </p>
      <Link to="/products" className="px-8 py-4 bg-brand-green text-white font-medium rounded-md hover:bg-brand-green-dark transition-all shadow-md">
        Continue Shopping
      </Link>
    </div>
  );
}