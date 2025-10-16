import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Calendar, MessageSquare, FileText, TrendingUp, ChevronRight } from 'lucide-react';

export function BentoFeatures() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            Built for modern teams
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Every feature designed to make project management effortless and intuitive.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Large Feature 1 - Timeline View */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onMouseEnter={() => setHoveredCard(0)}
            onMouseLeave={() => setHoveredCard(null)}
            className="md:col-span-2 lg:row-span-2"
          >
            <Card className="p-8 h-full bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 hover:border-primary/40 transition-all duration-300 group relative overflow-hidden">
              {/* Animated background gradient */}
              <motion.div
                animate={{
                  opacity: hoveredCard === 0 ? 1 : 0,
                  scale: hoveredCard === 0 ? 1 : 0.8,
                }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent"
              />
              
              <div className="flex flex-col h-full relative z-10">
                <motion.div
                  animate={{ rotate: hoveredCard === 0 ? 360 : 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Calendar className="h-10 w-10 mb-4 text-primary" />
                </motion.div>
                <h3 className="text-2xl mb-3">Timeline View</h3>
                <p className="text-muted-foreground mb-6">
                  Visualize your entire project timeline with our intuitive Gantt-style interface. Drag and drop to reschedule, see dependencies, and track progress in real-time.
                </p>
                
                {/* Timeline visualization */}
                <div className="mt-auto space-y-4">
                  {/* Date markers */}
                  <div className="flex justify-between text-xs text-muted-foreground mb-2 px-2">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                  </div>
                  
                  <div className="space-y-3 bg-background/80 backdrop-blur-sm rounded-lg p-5 border border-border">
                    {[
                      { width: '55%', delay: 0, color: 'bg-primary', label: 'Design Phase', start: '0%' },
                      { width: '45%', delay: 0.1, color: 'bg-blue-500', label: 'Development', start: '25%' },
                      { width: '40%', delay: 0.2, color: 'bg-purple-500', label: 'Testing & QA', start: '50%' },
                    ].map((bar, i) => (
                      <div key={i} className="relative">
                        <div className="flex items-center gap-2 mb-2">
                          <motion.div 
                            className={`w-2.5 h-2.5 rounded-full ${bar.color}`}
                            whileHover={{ scale: 1.3 }}
                            animate={{
                              scale: hoveredCard === 0 ? [1, 1.2, 1] : 1,
                            }}
                            transition={{ duration: 1, repeat: hoveredCard === 0 ? Infinity : 0, delay: i * 0.2 }}
                          />
                          <span className="text-xs text-foreground/80">{bar.label}</span>
                        </div>
                        <div className="h-7 bg-muted/40 rounded overflow-hidden relative">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: bar.width }}
                            viewport={{ once: true }}
                            transition={{ delay: bar.delay + 0.3, duration: 0.8 }}
                            className={`absolute top-0.5 bottom-0.5 ${bar.color} rounded shadow-sm`}
                            style={{ marginLeft: bar.start }}
                            whileHover={{ scale: 1.02, y: -1 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <AnimatePresence>
                  {hoveredCard === 0 && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="mt-4 flex items-center gap-2 text-sm text-primary"
                    >
                      <span>Explore timeline</span>
                      <ChevronRight className="h-4 w-4" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Card>
          </motion.div>

          {/* Small Feature 1 - Team Chat */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
              <motion.div
                animate={{
                  scale: hoveredCard === 1 ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.5 }}
              >
                <MessageSquare className="h-8 w-8 mb-4 text-purple-500" />
              </motion.div>
              <h3 className="text-xl mb-2">Team Chat</h3>
              <p className="text-muted-foreground mb-4">
                Built-in messaging keeps conversations organized by project.
              </p>

              {/* Chat bubbles with avatars */}
              <div className="mt-6 space-y-3">
                {[
                  { width: '80%', align: 'left', color: 'bg-purple-500/20' },
                  { width: '70%', align: 'right', color: 'bg-primary/20' },
                  { width: '60%', align: 'left', color: 'bg-purple-500/20' },
                ].map((bubble, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: bubble.align === 'left' ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className={`flex ${bubble.align === 'right' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className="flex items-center gap-2" style={{ width: bubble.width }}>
                      {bubble.align === 'left' && (
                        <div className="w-6 h-6 rounded-full bg-purple-500/30 flex-shrink-0" />
                      )}
                      <div className={`h-8 ${bubble.color} rounded-lg flex-1`} />
                      {bubble.align === 'right' && (
                        <div className="w-6 h-6 rounded-full bg-primary/30 flex-shrink-0" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Small Feature 2 - Documentation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onMouseEnter={() => setHoveredCard(2)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
              <motion.div
                animate={{
                  y: hoveredCard === 2 ? [-2, 2, -2] : 0,
                }}
                transition={{ duration: 0.5, repeat: hoveredCard === 2 ? Infinity : 0 }}
              >
                <FileText className="h-8 w-8 mb-4 text-blue-500" />
              </motion.div>
              <h3 className="text-xl mb-2">Documentation</h3>
              <p className="text-muted-foreground mb-4">
                Create and share docs, wikis, and knowledge bases.
              </p>

              {/* Document preview with structure */}
              <div className="mt-6 bg-background/50 rounded-lg p-4 border border-border/50 space-y-3">
                {/* Header */}
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="h-3 rounded bg-blue-500/30 w-3/4 origin-left"
                />
                {/* Content lines */}
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.05 }}
                    className={`h-2 rounded bg-blue-500/10 origin-left ${
                      i === 2 ? 'w-1/2' : 'w-full'
                    }`}
                  />
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Large Feature 2 - Real-time Analytics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            onMouseEnter={() => setHoveredCard(3)}
            onMouseLeave={() => setHoveredCard(null)}
            className="md:col-span-2"
          >
            <Card className="p-8 h-full bg-gradient-to-br from-green-500/5 to-emerald-500/10 border-green-500/20 hover:border-green-500/40 transition-all duration-300 group relative overflow-hidden">
              <motion.div
                animate={{
                  opacity: hoveredCard === 3 ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-emerald-500/5 to-transparent"
              />
              
              <div className="flex flex-col sm:flex-row items-start gap-6 relative z-10">
                <div className="flex-1">
                  <motion.div
                    animate={{ scale: hoveredCard === 3 ? 1.1 : 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <TrendingUp className="h-10 w-10 mb-4 text-green-500" />
                  </motion.div>
                  <h3 className="text-2xl mb-3">Real-time Analytics</h3>
                  <p className="text-muted-foreground">
                    Track team performance, project health, and resource allocation with beautiful dashboards and custom reports.
                  </p>

                  <AnimatePresence>
                    {hoveredCard === 3 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="mt-4 flex items-center gap-2 text-sm text-green-500"
                      >
                        <span>View analytics</span>
                        <ChevronRight className="h-4 w-4" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="w-full sm:w-48 h-32 bg-background/50 backdrop-blur-sm rounded-lg p-4 flex items-end gap-2 border border-border/50">
                  {[40, 65, 45, 80, 60, 90].map((height, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.1 }}
                      className="flex-1 bg-gradient-to-t from-green-500/50 to-green-500/30 rounded-t cursor-pointer"
                    />
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
