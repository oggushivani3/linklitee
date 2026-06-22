import { motion } from 'framer-motion';

const steps = [
  {
    step: "01",
    title: "Paste your URL",
    description: "Copy and paste your long, unwieldy link into our shortening tool."
  },
  {
    step: "02",
    title: "Generate Link",
    description: "Click shorten to instantly create a clean, memorable URL."
  },
  {
    step: "03",
    title: "Share Anywhere",
    description: "Use your new link across social media, emails, and marketing campaigns."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            How It Works
          </motion.h2>
          <motion.p 
            className="text-lg text-slate-600 dark:text-slate-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Three simple steps to transform your links and supercharge your sharing.
          </motion.p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-start gap-8 relative max-w-5xl mx-auto">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 -translate-y-1/2 z-0" />

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="flex-1 text-center relative z-10 w-full"
            >
              <div className="w-16 h-16 mx-auto bg-white dark:bg-slate-800 border-4 border-slate-50 dark:border-slate-900 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-primary/10">
                <span className="text-xl font-bold text-primary">{step.step}</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
