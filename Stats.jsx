import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, Building, Wrench } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function Stats() {
  const { t } = useTranslation();
  const statsData = [
    { number: "2000", label: t('statsFounded'), icon: <Building className="w-6 h-6 text-white" /> },
    { number: "60+", label: t('statsEmployees'), icon: <Users className="w-6 h-6 text-white" /> },
    { number: "16.7M", label: t('statsTurnover'), icon: <Award className="w-6 h-6 text-white" /> },
    { number: "4321", label: t('statsCaen'), icon: <Wrench className="w-6 h-6 text-white" /> }
  ];

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;