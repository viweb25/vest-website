import React from 'react';
import { Sparkles } from 'lucide-react';
import { ShimmerText } from '@/components/ui/shimmer-text';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  dark?: boolean; // if true, title is text-white, desc is lighter
  smallTitle?: boolean; // if true, renders a smaller title
  titleClassName?: string;
  as?: 'h1' | 'h2';
}

export function SectionHeader({ eyebrow, title, description, className, dark, smallTitle, titleClassName, as = 'h2' }: SectionHeaderProps) {
  const HeadingTag = as === 'h1' ? 'h1' : 'h2';
  return (
    <motion.div 
      className={cn("mb-16", className)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {eyebrow && (
        <div className={cn(
          "inline-flex items-center gap-2 px-3.5 py-1 rounded-full border mb-6 shadow-sm",
          dark ? "bg-white/10 border-white/20" : "bg-[#F4F6F8] border-[#E2E8F0]"
        )}>
          <Sparkles className={cn("w-3.5 h-3.5", dark ? "text-[#E7651A]" : "text-[#E7651A]")} strokeWidth={2.5} />
          <span className={cn(
            "text-[10px] sm:text-xs font-bold tracking-[0.1em] uppercase",
            dark ? "text-white" : "text-[#0B2340]"
          )}>
            {eyebrow}
          </span>
        </div>
      )}

      <HeadingTag
        className={cn("font-black uppercase mb-9", dark ? "text-white" : "text-[#0B2340]", titleClassName)}
        style={{
          fontSize: smallTitle ? "clamp(1.5rem, 3.5vw, 3rem)" : "clamp(2rem, 5vw, 4.25rem)",
          lineHeight: 0.98,
          letterSpacing: "-0.035em",
          WebkitTextStroke: smallTitle ? "1px currentColor" : "2px currentColor",
        }}
      >
        {title}
      </HeadingTag>

      {description && (
        <ShimmerText
          className={cn(
            "text-[clamp(1rem,1.2vw,1.15rem)] leading-[1.8] tracking-[0.005em] font-medium max-w-[64ch]",
            className?.includes("text-center") ? "mx-auto" : ""
          )}
          style={{
            color: dark ? "#B3C7DA" : "#536578",
            opacity: 1,
          }}
        >
          {description}
        </ShimmerText>
      )}
    </motion.div>
  );
}
