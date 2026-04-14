const testimonials = [
  {
    quote: "Horizon completely transformed how our team ships product. We went from bi-weekly releases to shipping multiple times a day. It's genuinely a game-changer.",
    name: 'Sarah Chen',
    role: 'CTO at Luminary',
    avatar: 'SC',
    color: 'bg-pink-400'
  },
  {
    quote: "The collaboration features alone are worth the price. Our remote team feels more connected than ever, and we've cut our stand-up meeting time in half.",
    name: 'Marcus Johnson',
    role: 'Lead Engineer at Nova Labs',
    avatar: 'MJ',
    color: 'bg-purple-400'
  },
  {
    quote: "I was skeptical at first, but after using Horizon for three months, I can't imagine going back. The analytics dashboard is incredibly powerful and intuitive.",
    name: 'Priya Patel',
    role: 'Product Manager at Stride',
    avatar: 'PP',
    color: 'bg-orange-400'
  },
  {
    quote: "Security was our biggest concern when evaluating platforms. Horizon's enterprise-grade security gave us the confidence to move our most sensitive workloads.",
    name: 'Alex Rivera',
    role: 'CISO at Apex Financial',
    avatar: 'AR',
    color: 'bg-green-400'
  },
  {
    quote: "The onboarding was seamless. We had our entire stack migrated and running in production within a week. The customer support team was exceptional.",
    name: 'Emma Thompson',
    role: 'Engineering Manager at Bluewave',
    avatar: 'ET',
    color: 'bg-blue-400'
  },
  {
    quote: "We've tried every platform out there. Horizon is the only one that truly scales with you. From 10 users to 10,000 — it just works, beautifully.",
    name: 'Liam Nakamura',
    role: 'Founder at Stackr',
    avatar: 'LN',
    color: 'bg-teal-400'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">Loved by teams worldwide</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">
            Don&apos;t take our word for it
          </h2>
          <p className="text-xl text-gray-500 leading-relaxed">
            Thousands of teams trust Horizon to power their most important work every day.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col">
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-gray-600 leading-relaxed flex-1 mb-6">&ldquo;{t.quote}&rdquo;</blockquote>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
