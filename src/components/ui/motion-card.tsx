import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface MotionCardProps {
  children: React.ReactNode;
  className?: string;
  index?: number;
}

export function MotionCard({ children, className, index = 0 }: MotionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card className={cn("transition-shadow hover:shadow-lg", className)}>
        {children}
      </Card>
    </motion.div>
  );
}

export function MotionIcon({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ rotate: 15 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      {children}
    </motion.div>
  );
}

export function MotionValue({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}