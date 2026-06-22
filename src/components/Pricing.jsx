import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for individuals and small projects.",
    features: ["Up to 50 links/month", "Basic analytics", "Standard support", "QR codes"],
    popular: false
  },
  {
    name: "Pro",
    price: "$12",
    period: "/month",
    description: "For professionals who need more power.",
    features: ["Unlimited links", "Advanced analytics", "Custom domains", "Priority support", "Link expiration"],
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large teams and organizations.",
    features: ["Everything in Pro", "SSO integration", "Dedicated success manager", "Custom SLA", "API access"],
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Simple, Transparent Pricing
          </motion.h2>
          <motion.p 
            className="text-lg text-slate-600 dark:text-slate-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Choose the perfect plan for your needs. No hidden fees.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-8 rounded-3xl relative ${plan.popular ? 'bg-primary text-white shadow-2xl scale-105 z-10' : 'bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-slate-900 dark:text-white'}`}
            >
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-slate-900 text-sm font-bold rounded-full">
                  Most Popular
                </span>
              )}
              
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-6 ${plan.popular ? 'text-primary-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {plan.description}
              </p>
              
              <div className="mb-8">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className={`text-sm ${plan.popular ? 'text-primary-100' : 'text-slate-500 dark:text-slate-400'}`}>{plan.period}</span>}
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className={`w-5 h-5 ${plan.popular ? 'text-white' : 'text-primary'}`} />
                    <span className={plan.popular ? 'text-white/90' : 'text-slate-600 dark:text-slate-300'}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.popular ? 'bg-white text-primary hover:bg-slate-50' : 'bg-primary/10 text-primary hover:bg-primary hover:text-white dark:bg-primary dark:text-white dark:hover:bg-primary/90'}`}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
