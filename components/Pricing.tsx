'use client';

import { useState } from 'react';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    annualPrice: 0,
    description: 'Perfect for individuals and small projects just getting started.',
    features: [
      '3 projects',
      '1 team member',
      '5GB storage',
      'Basic analytics',
      'Community support'
    ],
    cta: 'Get started free',
    highlighted: false
  },
  {
    name: 'Pro',
    monthlyPrice: 29,
    annualPrice: 24,
    description: 'Everything you need to scale your team and ship faster.',
    features: [
      'Unlimited projects',
      'Up to 20 team members',
      '100GB storage',
      'Advanced analytics',
      'Priority support',
      'Custom domains',
      'API access'
    ],
    cta: 'Start free trial',
    highlighted: true
  },
  {
    name: 'Enterprise',
    monthlyPrice: 99,
    annualPrice: 84,
    description: 'Advanced features and security for large-scale organizations.',
    features: [
      'Unlimited everything',
      'Unlimited team members',
      '1TB storage',
      'Custom analytics',
      'Dedicated support',
      'SSO & SAML',
      'SLA guarantee',
      'Custom integrations'
    ],
    cta: 'Contact sales',
    highlighted: false
  }
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">Simple pricing</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">
            Choose the plan that fits your needs
          </h2>
          <p className="text-xl text-gray-500 leading-relaxed">
            Start free. Scale as you grow. No surprises.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-medium ${!annual ? 'text-gray-900' : 'text-gray-400'}`}>Monthly</span>
          <button
            onClick={() => setAnnual(!annual)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              annual ? 'bg-primary-600' : 'bg-gray-200'
            }`}
            aria-label="Toggle annual billing"
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                annual ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${annual ? 'text-gray-900' : 'text-gray-400'}`}>
            Annual
            <span className="ml-1.5 inline-flex items-center px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-semibold">Save 20%</span>
          </span>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.highlighted
                  ? 'bg-primary-600 text-white shadow-2xl shadow-primary-200 scale-105'
                  : 'bg-white border border-gray-200'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className={`text-xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <p className={`text-sm leading-relaxed ${plan.highlighted ? 'text-primary-200' : 'text-gray-500'}`}>{plan.description}</p>
              </div>
              <div className="mb-8">
                <div className="flex items-end gap-1">
                  <span className={`text-5xl font-extrabold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                    ${annual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className={`text-sm pb-2 ${plan.highlighted ? 'text-primary-200' : 'text-gray-400'}`}>/month</span>
                </div>
                {annual && plan.monthlyPrice > 0 && (
                  <p className={`text-xs mt-1 ${plan.highlighted ? 'text-primary-200' : 'text-gray-400'}`}>
                    Billed annually (${annual ? plan.annualPrice * 12 : plan.monthlyPrice * 12}/yr)
                  </p>
                )}
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature, fi) => (
                  <li key={fi} className="flex items-center gap-3">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 ${plan.highlighted ? 'text-primary-200' : 'text-primary-500'}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={`text-sm ${plan.highlighted ? 'text-primary-100' : 'text-gray-600'}`}>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
                  plan.highlighted
                    ? 'bg-white text-primary-600 hover:bg-primary-50 shadow-lg'
                    : 'bg-primary-600 text-white hover:bg-primary-700 shadow-md shadow-primary-100'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
