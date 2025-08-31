import React, { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';

const Icon = ({ name, className }) => {
  const LucideIcon = LucideIcons[name];
  if (!LucideIcon) return null;
  return <LucideIcon className={className} />;
};

const Stats = () => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/api/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch stats:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-12">Loading stats...</div>;

  return (
    <section className="py-12 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <Icon name={stat.icon} className="h-12 w-12 text-indigo-600 dark:text-indigo-400 mb-2" />
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;