
import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Shield, ArrowRight, Lightbulb, Wifi, Lock, Thermometer, Network } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Services() {
  const { t } = useTranslation();

  const servicesData = {
    consultanta: {
      id: "consultanta",
      icon: <Lightbulb className="w-8 h-8 text-white" />,
      title: t('serviceConsultingTitle'),
      description: t('serviceConsultingDesc'),
    },
    "integrare-sisteme": {
      id: "integrare-sisteme",
      icon: <Settings className="w-8 h-8 text-white" />,
      title: t('serviceIntegrationTitle'),
      description: t('serviceIntegrationDesc'),
    },
    "suport-operational": {
      id: "suport-operational",
      icon: <Shield className="w-8 h-8 text-white" />,
      title: t('serviceSupportTitle'),
      description: t('serviceSupportDesc'),
    }
  };

  const integrationServices = [
    {
      id: "fibra-optica",
      title: "Fibră Optică",
      description: "Soluții de mare viteză pentru transmisii de date, voce și video, asigurând o infrastructură de rețea fiabilă și performantă.",
      icon: <Wifi className="w-8 h-8 text-primary" />,
      image: "fibra-optica"
    },
    {
      id: "securitate",
      title: "Securitate",
      description: "Sisteme integrate de securitate, inclusiv supraveghere video, control acces și detecție efracție pentru protecția completă a activelor.",
      icon: <Lock className="w-8 h-8 text-primary" />,
      image: "securitate"
    },
    {
      id: "climatizare",
      title: "Climatizare și Aer Condiționat",
      description: "Instalare și mentenanță pentru sisteme de climatizare și ventilație, asigurând un mediu optim în spații rezidențiale și comerciale.",
      icon: <Thermometer className="w-8 h-8 text-primary" />,
      image: "climatizare"
    },
    {
      id: "retele-structurate",
      title: "Rețele Structurate Voce-Date",
      description: "Proiectare și implementare de rețele structurate pentru o comunicare eficientă și o infrastructură IT solidă și scalabilă.",
      icon: <Network className="w-8 h-8 text-primary" />,
      image: "retele-structurate"
    }
  ];

  return (
    <section id="services" className="py-20 section-bg">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            {t('servicesTitle')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('servicesSubtitle')}
          </p>
        </motion.div>

        <Tabs defaultValue="consultanta" className="w-full">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 gap-2 mb-10">
            {Object.values(servicesData).map((service) => (
              <TabsTrigger key={service.id} value={service.id}>{service.title}</TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="consultanta">
             <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="card-bg p-8"
              >
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                      {servicesData.consultanta.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-4">{servicesData.consultanta.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{servicesData.consultanta.description}</p>
                    <Link to={`/servicii/consultanta`}>
                      <Button 
                        size="lg"
                        className="w-full sm:w-auto mt-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-md hover:shadow-lg transition-all duration-300"
                      >
                        {t('learnMore')} <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                  <div>
                    <img  className="rounded-xl shadow-lg w-full h-64 object-cover" alt={servicesData.consultanta.title} src="https://images.unsplash.com/photo-1581094481644-f2ab64522498" />
                  </div>
                </div>
              </motion.div>
          </TabsContent>
          
          <TabsContent value="integrare-sisteme">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {integrationServices.map((service) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="card-bg p-6 flex flex-col text-center items-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="bg-primary/10 p-4 rounded-full mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-card-foreground mb-3 flex-grow">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 text-sm flex-grow">{service.description}</p>
                  <Link to={`/integrare/${service.id}`} className="mt-auto w-full">
                    <Button 
                      variant="outline"
                      className="w-full font-semibold"
                    >
                      {t('learnMore')} <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="suport-operational">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="card-bg p-8"
              >
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                      {servicesData['suport-operational'].icon}
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-4">{servicesData['suport-operational'].title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{servicesData['suport-operational'].description}</p>
                    <Link to={`/servicii/suport-operational`}>
                      <Button
                        size="lg"
                        className="w-full sm:w-auto mt-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-md hover:shadow-lg transition-all duration-300"
                      >
                        {t('learnMore')} <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                  <div>
                    <img  className="rounded-xl shadow-lg w-full h-64 object-cover" alt={servicesData['suport-operational'].title} src="https://images.unsplash.com/photo-1668438599311-b426736a3faa" />
                  </div>
                </div>
              </motion.div>
          </TabsContent>

        </Tabs>
      </div>
    </section>
  );
}

export default Services;
