import { motion } from 'framer-motion';

const stats = [
  { value: "50M+", label: "Links Created" },
  { value: "2B+", label: "Clicks Tracked" },
  { value: "100k+", label: "Active Users" },
  { value: "190+", label: "Countries Served" }
];

export default function Statistics() {
  return (
    <section className="py-20 border-y border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-slate-100 dark:divide-slate-800">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="text-center px-4"
            >
              <h4 className="text-4xl md:text-5xl font-extrabold text-primary mb-2">
                {stat.value}
              </h4>
              <p className="text-slate-600 dark:text-slate-400 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
