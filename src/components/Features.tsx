import { motion } from 'motion/react';
import { CheckSquare, Users, BarChart3, Zap, Shield, Globe } from 'lucide-react';
import { Card } from './ui/card';
import { TiltCard } from './TiltCard';

export function Features() {
  const features = [
    {
      icon: CheckSquare,
      title: 'Smart Task Management',
      description: 'Create, assign, and track tasks with intelligent automation and customizable workflows.',
      gradient: 'from-blue-500/10 to-cyan-500/10',
      iconColor: 'text-blue-500',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Real-time collaboration tools that keep your team aligned and productive.',
      gradient: 'from-purple-500/10 to-pink-500/10',
      iconColor: 'text-purple-500',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Gain insights with powerful reporting and visualization tools.',
      gradient: 'from-green-500/10 to-emerald-500/10',
      iconColor: 'text-green-500',
    },
    {
      icon: Zap,
      title: 'Workflow Automation',
      description: 'Automate repetitive tasks and focus on what matters most.',
      gradient: 'from-yellow-500/10 to-orange-500/10',
      iconColor: 'text-yellow-600',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level encryption and compliance with industry standards.',
      gradient: 'from-red-500/10 to-rose-500/10',
      iconColor: 'text-red-500',
    },
    {
      icon: Globe,
      title: 'Global Access',
      description: 'Work from anywhere with cloud-based accessibility and mobile apps.',
      gradient: 'from-indigo-500/10 to-violet-500/10',
      iconColor: 'text-indigo-500',
    },
  ];

  return (
    <section id="features" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to streamline your workflow and boost team productivity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <TiltCard tiltAmount={5}>
                <Card className="p-6 h-full border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg relative overflow-hidden">
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
                  
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                    <feature.icon className={`h-6 w-6 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-xl mb-2 relative z-10">{feature.title}</h3>
                  <p className="text-muted-foreground relative z-10">{feature.description}</p>
                </Card>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
