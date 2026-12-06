import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react';
import { cn } from '@/lib/utils';

interface MotionPageProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
}

/**
 * Smooth hardware-accelerated page wrapper for Customer Portal views.
 */
export const MotionPage: React.FC<MotionPageProps> = ({ children, className, ...rest }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface MotionStaggerGridProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  staggerDelay?: number;
}

/**
 * Staggered grid container for Bento KPI cards and facility grids.
 */
export const MotionStaggerGrid: React.FC<MotionStaggerGridProps> = ({
  children,
  className,
  staggerDelay = 0.06,
  ...rest
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface MotionBentoCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  hoverLift?: boolean;
}

/**
 * Interactive Bento / SaaS card with spring hover elevation and ambient ParkEase glow.
 */
export const MotionBentoCard: React.FC<MotionBentoCardProps> = ({
  children,
  className,
  hoverLift = true,
  ...rest
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: {
          opacity: 1,
          y: 0,
          transition: { type: 'spring', stiffness: 320, damping: 26 },
        },
      }}
      whileHover={hoverLift ? { y: -3, scale: 1.008 } : undefined}
      whileTap={hoverLift ? { scale: 0.992 } : undefined}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={cn('relative group', className)}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface LivePulseDotProps {
  colorClass?: string;
  className?: string;
}

/**
 * Subtle real-time pulsing indicator dot for live sessions and availability.
 */
export const LivePulseDot: React.FC<LivePulseDotProps> = ({
  colorClass = 'bg-emerald-500',
  className,
}) => {
  return (
    <span className={cn('relative flex h-2.5 w-2.5 shrink-0', className)}>
      <span
        className={cn(
          'animate-ping absolute inline-flex h-full w-full rounded-full opacity-70',
          colorClass,
        )}
      />
      <span className={cn('relative inline-flex rounded-full h-2.5 w-2.5', colorClass)} />
    </span>
  );
};
