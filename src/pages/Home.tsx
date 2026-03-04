import { motion } from 'motion/react';
import { ArrowRight, Sprout, Globe2, Users2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(42,111,42,0.15),transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-agro-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-agro-glow/10 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-agro-primary/10 border border-agro-primary/30 text-agro-glow mb-8"
          >
            <Sprout className="w-4 h-4" />
            <span className="text-sm font-medium tracking-wide uppercase">Cameroon's Agro-Innovation Hub</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight"
          >
            Cultivating The <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-agro-glow to-agro-primary neon-glow-text">
              Future of Farming
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10"
          >
            Empowering African agriculture through cutting-edge biotechnology, sustainable practices, and a thriving community of innovators.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-agro-primary text-white font-medium hover:bg-agro-primary/90 neon-glow flex items-center justify-center gap-2 transition-all duration-300 group">
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent border border-agro-primary/50 text-white font-medium hover:bg-agro-primary/10 flex items-center justify-center gap-2 transition-all duration-300">
              Explore Services
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-t border-agro-primary/10 bg-agro-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Users2, label: "Active Farmers", value: "10,000+" },
              { icon: Sprout, label: "Projects Launched", value: "500+" },
              { icon: Globe2, label: "Regions Covered", value: "10" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="p-8 rounded-2xl bg-agro-dark border border-agro-primary/20 flex flex-col items-center text-center group hover:border-agro-glow/50 transition-colors"
              >
                <div className="p-4 rounded-full bg-agro-primary/10 text-agro-glow mb-4 group-hover:neon-glow transition-all">
                  <stat.icon className="w-8 h-8" />
                </div>
                <h3 className="text-4xl font-display font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-gray-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
