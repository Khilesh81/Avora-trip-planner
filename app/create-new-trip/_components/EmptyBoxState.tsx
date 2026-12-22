
'use client';

import React from 'react';
import {
  CalendarDays,
  Wallet,
  Mountain,
  Palmtree,
  Sparkles,
  ArrowUpRight,
  Plane,
} from 'lucide-react';

const suggestions = [
  {
    title: 'Weekend getaway',
    description: 'A quick escape for a refreshing break.',
    icon: CalendarDays,
    color: 'bg-blue-500/10 text-blue-500',
    prompt: 'Plan a relaxing weekend getaway for me.',
  },
  {
    title: 'Budget-friendly trip',
    description: 'Explore amazing places without overspending.',
    icon: Wallet,
    color: 'bg-emerald-500/10 text-emerald-500',
    prompt: 'Plan an affordable trip with travel, hotel and food costs.',
  },
  {
    title: 'Adventure awaits',
    description: 'Discover mountains and exciting activities.',
    icon: Mountain,
    color: 'bg-orange-500/10 text-orange-500',
    prompt: 'Suggest an adventurous trip with trekking and outdoor activities.',
  },
  {
    title: 'Peaceful vacation',
    description: 'Find beautiful places to relax and recharge.',
    icon: Palmtree,
    color: 'bg-purple-500/10 text-purple-500',
    prompt: 'Plan a peaceful vacation with beautiful scenery and relaxing activities.',
  },
];

const EmptyBoxState = ({
  onSuggestionClick,
}: {
  onSuggestionClick: (prompt: string) => void;
}) => {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-5">

      {/* Welcome Section */}
      <div className="text-center mb-6">

        <h2 className="font-bold text-2xl sm:text-3xl
          tracking-tight leading-snug">
          Where would you like to{' '}
          <span className="text-primary">explore?</span>
        </h2>

        <p className="text-muted-foreground mt-2.5 max-w-md
          mx-auto text-sm leading-5">
          Tell us your travel plans and let AI help you
          create your perfect journey.
        </p>

      </div>

      {/* Suggestions */}
      <div>

        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={16} className="text-primary" />

          <h3 className="font-semibold text-sm">
            Let's get started
          </h3>

          <span className="text-xs text-muted-foreground ml-auto">
            Choose an idea
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">

          {suggestions.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => onSuggestionClick(item.prompt)}
                className="group text-left flex items-center
                  gap-3 p-3.5 rounded-xl border
                  bg-card
                  hover:border-primary/50 hover:bg-primary/[0.03]
                  hover:shadow-md transition-all duration-200
                  cursor-pointer"
                  
              >

                {/* Icon */}
                <div className={`shrink-0 p-2.5 rounded-lg
                  ${item.color}
                  group-hover:scale-105 transition-transform duration-200`}>
                  <Icon size={19} />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">

                  <h4 className="font-semibold text-sm tracking-tight">
                    {item.title}
                  </h4>

                  <p className="text-xs text-muted-foreground
                    mt-0.5 leading-4">
                    {item.description}
                  </p>

                </div>

                {/* Arrow */}
                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-muted-foreground
                    group-hover:text-primary
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                    transition-all duration-200"
                />

              </button>
            );
          })}

        </div>

      </div>

      {/* Footer */}
      <div className="flex justify-center items-center gap-2
        mt-8 text-xs text-muted-foreground">
        <Plane size={15} className="text-primary" />
        <span>Less planning, more exploring.</span>
      </div>

    </div>
  );
};

export default EmptyBoxState;
