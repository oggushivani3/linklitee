import { motion } from 'framer-motion';
import { Zap, BarChart3, Shield, Globe2, QrCode, Link2 } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: "Fast Performance",
    description: "Our global edge network ensures your links redirect instantly from anywhere in the world."
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Track clicks, geographic data, and referral sources in real-time."
  },
  {
    icon: Shield,
    title: "Secure Links",
    description: "Enterprise-grade encryption and malware scanning to protect your audience."
  },
  {
    icon: Globe2,
    title: "Custom Domains",
    description: "Build brand trust by using your own domain names for your shortened links."
  },
  {
    icon: QrCode,
    title: "QR Codes",
    description: "Generate high-quality QR codes for your links to bridge offline and online marketing."
  },
  {
    icon: Link2,
    title: "Link Management",
    description: "Organize, tag, and update your links seamlessly from a unified dashboard."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Everything You Need
          </motion.h2>
          <motion.p 
            className="text-lg text-slate-600 dark:text-slate-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            LinkLitee provides a comprehensive suite of tools to help you manage and optimize your links effectively.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
