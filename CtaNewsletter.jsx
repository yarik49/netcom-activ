
import React from 'react';
import { motion } from 'framer-motion';
import NewsletterForm from './NewsletterForm';
import { useTranslation } from 'react-i18next';

function CtaNewsletter() {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-10 md:p-16 text-center text-white shadow-2xl"
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            {t('footerSubscribe')}
          </h2>
          <p className="max-w-2xl mx-auto mb-8">
            {t('footerSubscribeText')}
          </p>
          <div className="max-w-md mx-auto">
            <NewsletterForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CtaNewsletter;
