export default function CTA() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 px-8 py-20 text-center">
          {/* Decorative blobs */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary-500/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary-900/40 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

          <div className="relative">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6">
              Ready to build something amazing?
            </h2>
            <p className="text-xl text-primary-200 max-w-2xl mx-auto mb-10">
              Join over 10,000 teams already using Horizon to ship faster, collaborate better, and build products people love.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-primary-700 text-base font-semibold hover:bg-primary-50 transition-all shadow-lg"
              >
                Start for free
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl border border-primary-400 text-white text-base font-semibold hover:bg-primary-700 transition-all"
              >
                Talk to sales
              </a>
            </div>
            <p className="mt-6 text-sm text-primary-300">No credit card required &bull; Free 14-day trial &bull; Cancel anytime</p>
          </div>
        </div>
      </div>
    </section>
  );
}
