export default function Contact() {
  return (
    <div className="bg-brand-bg min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-brand-green-dark mb-4">Get in Touch</h1>
          <p className="text-brand-muted">Have a question or want to place a bulk order? We're here to help.</p>
        </div>

        <div className="bg-white rounded-3xl border border-brand-border shadow-xl p-8 md:p-12">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-brand-text mb-2">First Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-lg border border-brand-border focus:ring-2 focus:ring-brand-green/20 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text mb-2">Last Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-lg border border-brand-border focus:ring-2 focus:ring-brand-green/20 outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-brand-text mb-2">Email Address</label>
              <input type="email" className="w-full px-4 py-3 rounded-lg border border-brand-border focus:ring-2 focus:ring-brand-green/20 outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-brand-text mb-2">Message</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-brand-border focus:ring-2 focus:ring-brand-green/20 outline-none"></textarea>
            </div>
            <div className="md:col-span-2">
              <button type="button" className="w-full bg-brand-green text-white px-8 py-4 rounded-md font-bold hover:bg-brand-green-dark transition-all shadow-md">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}