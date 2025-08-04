import React from 'react';
import { motion } from 'framer-motion';
import { Award, Shield, MapPin, Phone, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="aspect-w-16 aspect-h-9 min-h-[400px]"
          >
            <iframe 
              className="w-full h-full rounded-2xl shadow-2xl"
              src="https://www.youtube.com/embed/oBXozxAlIsc" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen>
            </iframe>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              {t('aboutTitle')}
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              {t('aboutDesc')}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-card rounded-lg p-4 border">
                <Award className="w-8 h-8 text-blue-500 mb-2" />
                <span className="text-foreground font-semibold">{t('aboutTrademark')}</span>
                <p className="text-muted-foreground text-sm">{t('aboutOsim')}</p>
              </div>
              <div className="bg-card rounded-lg p-4 border">
                <Shield className="w-8 h-8 text-green-500 mb-2" />
                <span className="text-foreground font-semibold">{t('aboutStability')}</span>
                <p className="text-muted-foreground text-sm">{t('aboutInsolvency')}</p>
              </div>
            </div>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16"
        >
          <div className="bg-card rounded-2xl shadow-lg p-8 border grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">{t('aboutLocationTitle')}</h3>
              <div className="space-y-3 text-muted-foreground">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 mr-3 mt-1 text-blue-500 flex-shrink-0" />
                  <span>Strada Humorului 109, Scheia 727525, Județul Suceava, România</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-blue-500" />
                  <a href="tel:+40230526789" className="hover:text-blue-400 transition-colors">+40 230 526 789</a>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-blue-500" />
                  <a href="mailto:office@netcom-activ.ro" className="hover:text-blue-400 transition-colors">office@netcom-activ.ro</a>
                </div>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden h-64 md:h-full">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=26.2150,47.6355,26.2250,47.6405&layer=mapnik&marker=47.6380,26.2200"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;