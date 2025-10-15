import { Leaf, Sprout, type LucideProps } from 'lucide-react';
import * as React from 'react';

export const Logo = (props: LucideProps) => (
  <div className="flex items-center gap-2" {...props}>
    <div className="relative">
      <Leaf className="w-6 h-6 text-primary" />
      <Sprout className="w-4 h-4 absolute -bottom-1 -right-1 text-accent" />
    </div>
    <span className="text-lg font-bold text-primary">Smart Irrigation Advisor</span>
  </div>
);
