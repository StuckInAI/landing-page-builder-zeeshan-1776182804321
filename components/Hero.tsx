export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-white" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-primary-100/40 to-transparent" />

      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-100/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            Now in public beta — Try it free
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
            Build the future,
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-700">
              ship faster.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto mb-10">
            Horizon is the all-in-one platform that empowers teams to move quickly, collaborate seamlessly, and launch products the world loves.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary-600 text-white text-base font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-200 hover:shadow-primary-300"
            >
              Start building free
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-gray-700 text-base font-semibold hover:bg-gray-50 transition-all border border-gray-200 shadow-sm"
            >
              <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Watch demo
            </a>
          </div>

          {/* Social proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex -space-x-2">
              {['bg-pink-400', 'bg-purple-400', 'bg-yellow-400', 'bg-green-400', 'bg-blue-400'].map((color, i) => (
                <div key={i} className={`w-8 h-8 rounded-full ${color} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <span>
              <strong className="text-gray-800 font-semibold">10,000+</strong> teams already building with Horizon
            </span>
          </div>
        </div>

        {/* Hero visual */}
        <div className="mt-20 relative">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="bg-gray-100 flex items-center gap-1.5 px-4 py-3">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-4 text-xs text-gray-400 font-mono">horizon.app/dashboard</span>
            </div>
            <div className="p-6 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div className="h-8 bg-gray-100 rounded-lg w-1/3" />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-primary-50 border border-primary-100 rounded-xl p-5">
                      <div className="h-3 bg-primary-200 rounded w-2/3 mb-3" />
                      <div className="h-8 bg-primary-300 rounded w-1/2 mb-2" />
                      <div className="h-2 bg-primary-100 rounded w-3/4" />
                    </div>
                    <div className="bg-gray-50 border border-gray-100 rounded-xl p-5">
                      <div className="h-3 bg-gray-200 rounded w-2/3 mb-3" />
                      <div className="h-8 bg-gray-300 rounded w-1/2 mb-2" />
                      <div className="h-2 bg-gray-100 rounded w-3/4" />
                    </div>
                    <div className="bg-green-50 border border-green-100 rounded-xl p-5">
                      <div className="h-3 bg-green-200 rounded w-2/3 mb-3" />
                      <div className="h-8 bg-green-300 rounded w-1/2 mb-2" />
                      <div className="h-2 bg-green-100 rounded w-3/4" />
                    </div>
                    <div className="bg-purple-50 border border-purple-100 rounded-xl p-5">
                      <div className="h-3 bg-purple-200 rounded w-2/3 mb-3" />
                      <div className="h-8 bg-purple-300 rounded w-1/2 mb-2" />
                      <div className="h-2 bg-purple-100 rounded w-3/4" />
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="h-3 bg-gray-200 rounded w-1/4 mb-4" />
                    <div className="space-y-2">
                      {[80, 60, 90, 45, 70].map((w, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="h-2 bg-primary-200 rounded-full" style={{ width: `${w}%` }} />
                          <span className="text-xs text-gray-400">{w}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-8 bg-gray-100 rounded-lg w-2/3" />
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="bg-gray-50 rounded-lg p-3 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-100 flex-shrink-0" />
                        <div className="flex-1 space-y-1.5">
                          <div className="h-2.5 bg-gray-200 rounded w-3/4" />
                          <div className="h-2 bg-gray-100 rounded w-1/2" />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-primary-600 rounded-xl p-5 text-white">
                    <div className="h-3 bg-primary-400 rounded w-1/2 mb-3" />
                    <div className="h-6 bg-primary-400 rounded w-2/3 mb-4" />
                    <div className="h-8 bg-primary-500 rounded-lg w-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
