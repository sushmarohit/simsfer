import { forwardRef } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import type { HTMLAttributes } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'elevated' | 'glass' | 'flat';
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const variantClasses = {
  elevated: 'bg-white rounded-2xl shadow-card border border-slate-100',
  glass: 'bg-white/70 backdrop-blur-xl rounded-2xl border border-white/50 shadow-soft',
  flat: 'bg-slate-50 rounded-2xl border border-slate-200',
};

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'elevated', hover = false, padding = 'md', className = '', children, ...props }, ref) => {
    const classes = `${variantClasses[variant]} ${paddingClasses[padding]} ${className}`;

    if (hover) {
      const { onDrag, onDragStart, onDragEnd, ...restProps } = props;
      return (
        <motion.div
          ref={ref}
          className={classes}
          initial="rest"
          whileHover="hover"
          variants={{
            rest: { y: 0, boxShadow: '0 10px 40px -10px rgb(0 0 0 / 0.08)' },
            hover: { y: -4, boxShadow: '0 20px 50px -12px rgb(0 0 0 / 0.15)' },
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          {...(restProps as HTMLMotionProps<'div'>)}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
