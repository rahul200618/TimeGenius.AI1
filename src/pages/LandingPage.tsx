import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, Calendar, Users, Sparkles, TrendingUp, Clock, BookOpen, Zap, ChevronDown, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRef, useEffect, useState } from 'react';

const LandingPage = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const [counts, setCounts] = useState({ schedules: 0, faculty: 0, efficiency: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setCounts(prev => ({
          schedules: prev.schedules < 120 ? prev.schedules + 2 : 120,
          faculty: prev.faculty < 200 ? prev.faculty + 3 : 200,
          efficiency: prev.efficiency < 94 ? prev.efficiency + 1 : 94,
        }));
      }, 30);
      return () => clearInterval(interval);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={containerRef} className="relative bg-gradient-to-b from-background via-background to-card">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut", repeat: Infinity, repeatType: "reverse" }}
          className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ scale: 0.9, opacity: 0.3 }}
          animate={{ scale: 1.1, opacity: 0.8 }}
          transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatType: "reverse", delay: 1 }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-neon-glow/10 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ y: 0, opacity: 0.5 }}
          animate={{ y: [-20, 20], opacity: [0.3, 0.7] }}
          transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl"
        />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/50 shadow-sm"
        whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.95)" }}
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-2"
          >
            <Brain className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold gradient-text">TimeGenius.AI</span>
          </motion.div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#demo" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Demo</a>
            <Link to="/dashboard">
              <Button size="sm" className="glow-effect">Get Started</Button>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative min-h-screen flex items-center justify-center px-6"
      >
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm"
            >
              <Sparkles className="w-4 h-4 text-neon-cyan" />
              <span>Powered by Advanced AI</span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-bold leading-tight">
              Smarter Schedules
              <br />
              <span className="gradient-text neon-glow">for Smarter Education</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              AI-powered timetable generation aligned with NEP 2020. 
              Automated, conflict-free, and optimized for academic excellence.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex items-center justify-center gap-4 pt-8"
            >
              <Link to="/dashboard">
                <Button size="lg" className="text-lg px-8 py-6 animate-pulse-glow">
                  Generate Timetable
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <ChevronDown className="w-8 h-8 text-muted-foreground scroll-indicator" />
          </motion.div>
        </div>
      </motion.section>

      {/* Problem Section */}
      <section id="about" className="relative py-32 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6">The Challenge</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              NEP 2020 introduces multidisciplinary education with complex scheduling needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Faculty Overload",
                description: "Manual scheduling often leads to unbalanced workload distribution and burnout",
                delay: 0.1
              },
              {
                icon: Calendar,
                title: "Scheduling Conflicts",
                description: "Room and time conflicts are common with traditional methods",
                delay: 0.2
              },
              {
                icon: Clock,
                title: "Time-Consuming",
                description: "Creating timetables manually takes weeks and requires constant revision",
                delay: 0.3
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: item.delay }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="glass-panel p-8 rounded-2xl hover:shadow-2xl transition-all"
              >
                <item.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Solution Section */}
      <section id="features" className="relative py-32 px-6 bg-gradient-to-b from-transparent to-card/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6">
              <span className="gradient-text">AI-Powered</span> Solution
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Intelligent automation meets academic scheduling
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Automated Scheduling",
                description: "Generate complete timetables in seconds, not weeks",
                gradient: "from-primary/20 to-transparent",
                delay: 0.1
              },
              {
                icon: Brain,
                title: "Conflict-Free Optimization",
                description: "Zero faculty or room conflicts guaranteed by AI algorithms",
                gradient: "from-neon-glow/20 to-transparent",
                delay: 0.2
              },
              {
                icon: TrendingUp,
                title: "Real-Time Editing",
                description: "Dynamic adjustments with instant conflict detection",
                gradient: "from-neon-cyan/20 to-transparent",
                delay: 0.3
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: item.delay }}
                whileHover={{ y: -10 }}
                className={`relative glass-panel p-8 rounded-2xl overflow-hidden group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Preview */}
      <section id="demo" className="relative py-32 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6">See It In Action</h2>
            <p className="text-xl text-muted-foreground">
              Interactive timetable generation at your fingertips
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel p-8 rounded-3xl max-w-5xl mx-auto"
          >
            {/* Timetable Grid Preview */}
            <div className="grid grid-cols-6 gap-2 mb-8">
              <div className="text-xs font-semibold text-muted-foreground p-2">Time</div>
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
                <div key={day} className="text-xs font-semibold text-muted-foreground p-2">{day}</div>
              ))}
              
              {['9-10', '10-11', '11-12', '12-1', '2-3'].map((time, timeIdx) => (
                <>
                  <div key={time} className="text-xs text-muted-foreground p-2">{time}</div>
                  {[1, 2, 3, 4, 5].map((day) => (
                    <motion.div
                      key={`${time}-${day}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: (timeIdx * 5 + day) * 0.02 }}
                      whileHover={{ scale: 1.05, zIndex: 10 }}
                      className={`glass-panel p-3 rounded-lg cursor-pointer group relative ${
                        (timeIdx + day) % 3 === 0 ? 'bg-primary/10' : 
                        (timeIdx + day) % 3 === 1 ? 'bg-neon-glow/10' : 'bg-neon-cyan/10'
                      }`}
                    >
                      <div className="text-xs font-medium mb-1">CS{101 + timeIdx}</div>
                      <div className="text-xs text-muted-foreground">Room {101 + day}</div>
                      
                      {/* Hover tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block">
                        <div className="glass-panel p-2 rounded text-xs whitespace-nowrap">
                          <div className="font-semibold">Computer Science {101 + timeIdx}</div>
                          <div className="text-muted-foreground">Dr. Faculty {day}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary/50" />
                  <span className="text-xs text-muted-foreground">Theory</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-neon-glow/50" />
                  <span className="text-xs text-muted-foreground">Practical</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-neon-cyan/50" />
                  <span className="text-xs text-muted-foreground">Elective</span>
                </div>
              </div>
              <Link to="/timetable">
                <Button variant="outline" className="gap-2">
                  View Full Timetable
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="relative py-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { value: counts.schedules, suffix: '+', label: 'Schedules Generated', icon: Calendar },
              { value: counts.faculty, suffix: '+', label: 'Faculty Managed', icon: Users },
              { value: counts.efficiency, suffix: '%', label: 'Efficiency Rate', icon: TrendingUp },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center glass-panel p-8 rounded-2xl"
              >
                <stat.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <div className="text-5xl font-bold gradient-text mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Insight Section */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-transparent via-card/30 to-transparent">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-12 rounded-3xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-start gap-4 mb-6">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center"
                >
                  <Brain className="w-6 h-6 text-primary" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">AI Insight</h3>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, delay: 0.5 }}
                    className="text-lg text-muted-foreground"
                  >
                    "No faculty overload detected. Schedule optimized by 94%. 
                    All NEP 2020 requirements satisfied with zero conflicts across 
                    {' '}<span className="text-primary font-semibold">200+ faculty</span> and{' '}
                    <span className="text-neon-cyan font-semibold">50+ rooms</span>."
                  </motion.p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                {[
                  { label: 'Processing Time', value: '2.3s', icon: Clock },
                  { label: 'Courses Scheduled', value: '450+', icon: BookOpen },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.8 + idx * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <item.icon className="w-5 h-5 text-neon-cyan" />
                    <div>
                      <div className="text-xs text-muted-foreground">{item.label}</div>
                      <div className="text-lg font-semibold">{item.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-6xl font-bold">
              Join the Future of
              <br />
              <span className="gradient-text">Academic Scheduling</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transform your institution's timetable management with AI-powered intelligence
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/dashboard">
                <Button size="lg" className="text-lg px-12 py-8 animate-pulse-glow">
                  Try Demo Now
                  <Sparkles className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-border/50">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-primary" />
              <span className="font-bold gradient-text">TimeGenius.AI</span>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2025 TimeGenius.AI. Built for NEP 2020 Compliance.
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-neon-cyan origin-left z-50"
      />
    </div>
  );
};

export default LandingPage;
