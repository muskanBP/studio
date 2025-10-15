import { Leaf, Sprout, type LucideProps } from 'lucide-react';
import * as React from 'react';

export const Logo = (props: LucideProps) => (
  <div className="flex items-center gap-2" {...props}>
    <div className="relative">
      <Leaf className="w-8 h-8 text-primary" />
      <Sprout className="w-5 h-5 absolute -bottom-1 -right-1 text-secondary" />
    </div>
    <span className="text-xl font-bold font-headline text-primary">
      Smart Irrigation Advisor
    </span>
  </div>
);
