import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Building2, Clock, AlertCircle, TrendingUp } from 'lucide-react';

const KPICards = ({ kpis }) => {
  if (!kpis) return null;

  const cards = [
    {
      title: "Project Span",
      value: `${kpis.project_span_days} days`,
      icon: Calendar,
      color: "bg-blue-500/20 text-blue-600",
      delay: 0
    },
    {
      title: "Total Officers",
      value: kpis.total_officers,
      icon: Users,
      color: "bg-emerald-500/20 text-emerald-600",
      delay: 0.1
    },
    {
      title: "Total Roles",
      value: kpis.total_roles,
      icon: Building2,
      color: "bg-amber-500/20 text-amber-600",
      delay: 0.2
    },
    {
      title: "Ongoing Postings",
      value: kpis.ongoing_count,
      icon: TrendingUp,
      color: "bg-purple-500/20 text-purple-600",
      delay: 0.3
    },
    {
      title: "Vacant Periods",
      value: kpis.vacant_periods,
      icon: AlertCircle,
      color: "bg-rose-500/20 text-rose-600",
      delay: 0.4
    },
    {
      title: "Avg Tenure",
      value: `${Math.round(kpis.project_span_days / Math.max(kpis.total_officers, 1))}d`,
      icon: Clock,
      color: "bg-cyan-500/20 text-cyan-600",
      delay: 0.5
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
      {cards.map((card, idx) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: card.delay }}
          className="kpi-card"
        >
          <div className="flex items-center justify-between">
            <div className={`p-2 rounded-lg ${card.color}`}>
              <card.icon className="w-5 h-5" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-black">{card.value}</p>
            <p className="text-xs font-semibold text-black/50 uppercase tracking-wider">{card.title}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default KPICards;
