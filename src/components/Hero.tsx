import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ArrowRight, Play, CheckCircle2, Sparkles } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-6"
          >
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm">Trusted by 10,000+ teams worldwide</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 bg-gradient-to-br from-foreground to-foreground/60 bg-clip-text text-transparent"
          >
            Eliminate chaos.
            <br />
            Boost productivity.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            An intuitive project management platform that combines powerful task management with seamless team collaboration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <MagneticButton strength={0.2}>
              <Button size="lg" className="group w-full sm:w-auto">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </MagneticButton>
            <MagneticButton strength={0.2}>
              <Button size="lg" variant="outline" className="group w-full sm:w-auto">
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm text-muted-foreground"
          >
            {['Free 14-day trial', 'No credit card required', 'Cancel anytime'].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Animated Visual Elements */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 sm:mt-20 relative"
        >
          {/* Central floating card with grid pattern */}
          <div className="relative max-w-5xl mx-auto">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 blur-3xl rounded-full" />
            
            {/* Main card */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative bg-card/50 backdrop-blur-xl rounded-2xl border border-border/50 shadow-2xl p-8 sm:p-12 overflow-hidden"
            >
              {/* Grid pattern overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
              
              {/* Floating elements */}
              <div className="relative grid grid-cols-3 gap-4 sm:gap-6">
                {/* Top row - Feature badges */}
                {[
                  { icon: '📊', label: 'Analytics', color: 'from-blue-500/20 to-cyan-500/20', bgColor: 'bg-blue-500/10', delay: 0.6 },
                  { icon: '⚡', label: 'Automation', color: 'from-yellow-500/20 to-orange-500/20', bgColor: 'bg-yellow-500/10', delay: 0.7 },
                  { icon: '🎯', label: 'Goals', color: 'from-purple-500/20 to-pink-500/20', bgColor: 'bg-purple-500/10', delay: 0.8 },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: item.delay }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`bg-gradient-to-br ${item.color} backdrop-blur-sm rounded-xl p-4 sm:p-5 border border-border/50 cursor-pointer relative overflow-hidden group`}
                  >
                    <div className={`absolute inset-0 ${item.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                    <div className="relative z-10">
                      <div className="text-3xl sm:text-4xl mb-2">{item.icon}</div>
                      <div className="text-sm sm:text-base text-foreground/90">{item.label}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Center stats row */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 }}
                className="mt-6 grid grid-cols-3 gap-4 sm:gap-6"
              >
                {[
                  { value: '10K+', label: 'Teams' },
                  { value: '99.9%', label: 'Uptime' },
                  { value: '4.9★', label: 'Rating' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="bg-background/50 backdrop-blur-sm rounded-xl p-4 border border-border/30 text-center"
                  >
                    <div className="text-2xl sm:text-3xl mb-1">{stat.value}</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Bottom progress indicators */}
              <div className="mt-6 space-y-3">
                {[
                  { width: '85%', color: 'bg-gradient-to-r from-blue-500 to-cyan-500', delay: 1.0 },
                  { width: '92%', color: 'bg-gradient-to-r from-purple-500 to-pink-500', delay: 1.1 },
                  { width: '78%', color: 'bg-gradient-to-r from-green-500 to-emerald-500', delay: 1.2 },
                ].map((bar, i) => (
                  <div key={i} className="bg-muted/30 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: bar.width }}
                      transition={{ delay: bar.delay, duration: 1, ease: "easeOut" }}
                      className={`h-full ${bar.color}`}
                    />
                  </div>
                ))}
              </div>

              {/* Floating sparkle effect */}
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute top-4 right-4 text-primary"
              >
                <Sparkles className="h-6 w-6" />
              </motion.div>
            </motion.div>
          </div>

          {/* Floating decorative elements */}
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="hidden lg:block absolute -top-8 -left-8 w-20 h-20 bg-primary/10 rounded-2xl backdrop-blur-sm border border-primary/20"
          />
          <motion.div
            animate={{ 
              y: [0, 15, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ duration: 6, repeat: Infinity }}
            className="hidden lg:block absolute -bottom-8 -right-8 w-32 h-32 bg-secondary/30 rounded-3xl backdrop-blur-sm border border-border"
          />
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="hidden lg:block absolute top-1/2 -right-16 w-24 h-24 bg-purple-500/10 rounded-full blur-xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
