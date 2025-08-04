import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const servicesContent = {
  consultanta: {
    titleKey: 'serviceConsultingTitle',
    descriptionKey: 'serviceConsultingDesc',
    details: [
      {
        title: 'Planificarea Proiectelor',
        content: 'Analizăm cerințele și obiectivele specifice ale fiecărui proiect pentru a dezvolta un plan detaliat și fezabil. Ne asigurăm că toate resursele sunt alocate eficient și că termenele limită sunt realiste și respectate.',
        image: 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=800&auto=format&fit=crop'
      },
      {
        title: 'Proiectare Inginerească',
        content: 'Echipa noastră de ingineri utilizează cele mai noi tehnologii și standarde din industrie pentru a proiecta soluții electrice și de automatizare personalizate, sigure și eficiente energetic.',
        image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&auto=format&fit=crop'
      },
      {
        title: 'Managementul Implementării',
        content: 'Coordonăm fiecare etapă a implementării, de la achiziția echipamentelor până la instalarea și punerea în funcțiune. Asigurăm o comunicare transparentă și un control riguros al calității pe tot parcursul proiectului.',
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop'
      },
    ]
  },
  'integrare-sisteme': {
    titleKey: 'serviceIntegrationTitle',
    descriptionKey: 'serviceIntegrationDesc',
    details: [
      {
        title: 'Sisteme Electrice',
        content: 'Proiectăm și implementăm instalații electrice de joasă și medie tensiune, tablouri electrice, sisteme de iluminat și prize, respectând normele de siguranță și eficiență.',
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop'
      },
      {
        title: 'Automatizare și Control',
        content: 'Dezvoltăm soluții de automatizare pentru procese industriale, clădiri inteligente (BMS) și management energetic, utilizând PLC-uri, SCADA și alte tehnologii de vârf pentru a optimiza operațiunile și a reduce costurile.',
        image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&auto=format&fit=crop'
      },
      {
        title: 'Management Energetic',
        content: 'Implementăm sisteme de monitorizare și management al consumului de energie pentru a identifica oportunități de economisire și pentru a îmbunătăți eficiența energetică a clădirilor și proceselor industriale.',
        image: 'https://images.unsplash.com/photo-1665654923793-946e548810e7?w=800&auto=format&fit=crop'
      },
    ]
  },
  'suport-operational': {
    titleKey: 'serviceSupportTitle',
    descriptionKey: 'serviceSupportDesc',
    details: [
      {
        title: 'Mentenanță Tehnică Preventivă și Corectivă',
        content: 'Oferim planuri de mentenanță personalizate pentru a preveni defecțiunile și a prelungi durata de viață a echipamentelor. Intervenim rapid pentru a remedia orice problemă tehnică, minimizând timpul de inactivitate.',
        image: 'https://images.unsplash.com/photo-1579493934381-458f9a8c0d84?w=800&auto=format&fit=crop'
      },
      {
        title: 'Depanare Specializată',
        content: 'Echipa noastră de tehnicieni calificați este disponibilă pentru a diagnostica și rezolva rapid orice defecțiune a sistemelor electrice sau de automatizare, asigurând continuitatea operațiunilor.',
        image: 'https://images.unsplash.com/photo-1621905252507-b3c04a6ba189?w=800&auto=format&fit=crop'
      },
      {
        title: 'Suport Continuu și Modernizare',
        content: 'Oferim suport tehnic continuu și consultanță pentru modernizarea și extinderea sistemelor existente, pentru a vă menține competitivi și aliniați la cele mai noi tehnologii.',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop'
      },
    ]
  },
};

function ServiceDetail() {
  const { serviceId } = useParams();
  const { t } = useTranslation();
  const service = servicesContent[serviceId];

  if (!service) {
    return <div className="container mx-auto px-6 py-20 text-center text-foreground">Serviciu negăsit.</div>;
  }

  return (
    <>
      <Helmet>
        <title>{t(service.titleKey)} - Netcom Activ SRL</title>
        <meta name="description" content={t(service.descriptionKey)} />
      </Helmet>
      <div className="py-20 bg-secondary/30">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6"
        >
          <div className="mb-8">
            <Link to="/#services" className="flex items-center text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" />
              {t('navServices')}
            </Link>
          </div>
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">{t(service.titleKey)}</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t(service.descriptionKey)}</p>
          </div>
          <div className="space-y-16">
            {service.details.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}
              >
                <div className={index % 2 !== 0 ? 'lg:col-start-2' : ''}>
                  <img  className="rounded-2xl shadow-2xl w-full h-80 object-cover" alt={item.title} src="https://images.unsplash.com/photo-1652086939922-9582b3367e61" />
                </div>
                <div className={index % 2 !== 0 ? 'lg:col-start-1' : ''}>
                  <h2 className="text-3xl font-bold text-foreground mb-4">{item.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{item.content}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
}

export default ServiceDetail;