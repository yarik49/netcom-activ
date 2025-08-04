
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const integrationServicesContent = {
  'fibra-optica': {
    title: "Fibră Optică",
    description: "Infrastructură de comunicații de mare viteză pentru viitorul afacerii tale.",
    sections: [
      {
        title: "Ce este Fibra Optică?",
        content: "Fibra optică este o tehnologie avansată care utilizează fire subțiri de sticlă sau plastic pentru a transmite date sub formă de impulsuri luminoase. Aceasta permite viteze de transfer excepționale, stabilitate superioară și imunitate la interferențe electromagnetice, fiind soluția ideală pentru rețelele moderne de comunicații.",
        imageAlt: "Cablu de fibra optica cu lumina albastra",
        imageText: "Cablu de fibra optica cu lumina albastra"
      },
      {
        title: "Serviciile Noastre",
        content: "Oferim o gamă completă de servicii legate de fibra optică, de la proiectare și instalare la sudură, testare și mentenanță. Echipa noastră de specialiști certificați asigură implementarea unor rețele performante, scalabile și fiabile, adaptate nevoilor specifice ale fiecărui client, fie că este vorba de rețele locale (LAN), metropolitane (MAN) sau de arie largă (WAN).",
        imageAlt: "Tehnician care sudeaza fibra optica",
        imageText: "Tehnician care sudeaza fibra optica"
      }
    ]
  },
  'securitate': {
    title: "Sisteme de Securitate",
    description: "Protecție integrată și inteligentă pentru activele și personalul companiei.",
    sections: [
      {
        title: "Supraveghere Video (CCTV)",
        content: "Implementăm sisteme de supraveghere video de înaltă definiție, cu funcționalități avansate precum analiza video inteligentă, recunoaștere facială și stocare securizată în cloud. Soluțiile noastre oferă monitorizare în timp real și acces de la distanță, asigurând un nivel superior de securitate.",
        imageAlt: "Camera de supraveghere pe un perete",
        imageText: "Camera de supraveghere pe un perete"
      },
      {
        title: "Control Acces și Pontaj",
        content: "Sistemele noastre de control acces restricționează intrarea în zonele sensibile și monitorizează fluxul de personal. Oferim soluții moderne bazate pe carduri, biometrie sau aplicații mobile, integrate cu sisteme de pontaj pentru o administrare eficientă a resurselor umane.",
        imageAlt: "Persoana folosind un card de acces",
        imageText: "Persoana folosind un card de acces"
      },
      {
        title: "Detecție și Alarmare la Efracție",
        content: "Proiectăm și instalăm sisteme de detecție la efracție care utilizează senzori de mișcare, contacte magnetice și alte tehnologii pentru a detecta orice tentativă de intruziune. Sistemele sunt conectate la dispecerate de monitorizare pentru un răspuns rapid și eficient.",
        imageAlt: "Senzor de miscare instalat intr-un colt",
        imageText: "Senzor de miscare instalat intr-un colt"
      }
    ]
  },
  'climatizare': {
    title: "Climatizare și Aer Condiționat",
    description: "Soluții complete pentru un confort termic optim și eficiență energetică.",
    sections: [
      {
        title: "Instalare Profesională",
        content: "Asigurăm instalarea profesională a unei game variate de echipamente de climatizare și aer condiționat, de la unități split și multi-split la sisteme complexe de tip VRV/VRF pentru clădiri comerciale și industriale. Respectăm cele mai înalte standarde de calitate pentru a garanta o funcționare optimă și o durată de viață îndelungată a echipamentelor.",
        imageAlt: "Unitate de aer conditionat pe un perete exterior",
        imageText: "Unitate de aer conditionat pe un perete exterior"
      },
      {
        title: "Mentenanță și Service",
        content: "Oferim servicii complete de mentenanță preventivă și corectivă pentru a asigura eficiența energetică și funcționarea fără probleme a sistemelor de climatizare. Intervențiile regulate includ curățarea filtrelor, verificarea nivelului de agent frigorific și diagnosticarea componentelor electrice și mecanice.",
        imageAlt: "Tehnician verificand o unitate de climatizare",
        imageText: "Tehnician verificand o unitate de climatizare"
      }
    ]
  },
  'retele-structurate': {
    title: "Rețele Structurate Voce-Date",
    description: "Fundația solidă pentru comunicațiile și infrastructura IT a companiei tale.",
    sections: [
      {
        title: "Proiectare și Cablare",
        content: "Proiectăm și implementăm sisteme de cablare structurată (CAT5e, CAT6, CAT7) care susțin o gamă largă de aplicații, inclusiv date, voce, video și sisteme de management al clădirii. O infrastructură de cablare bine proiectată asigură performanță, flexibilitate și scalabilitate pentru viitor.",
        imageAlt: "Rack de servere cu cabluri de retea colorate",
        imageText: "Rack de servere cu cabluri de retea colorate"
      },
      {
        title: "Certificare și Testare",
        content: "Utilizăm echipamente de testare de ultimă generație pentru a certifica fiecare componentă a rețelei, garantând conformitatea cu standardele internaționale. Acest proces asigură o performanță optimă și reduce la minimum riscul de defecțiuni, oferind o rețea fiabilă pe care vă puteți baza.",
        imageAlt: "Aparat de testare a retelelor conectat la un patch panel",
        imageText: "Aparat de testare a retelelor conectat la un patch panel"
      }
    ]
  }
};


function IntegrationServiceDetail() {
  const { integrationId } = useParams();
  const service = integrationServicesContent[integrationId];

  if (!service) {
    return <div className="container mx-auto px-6 py-20 text-center text-foreground">Serviciu negăsit.</div>;
  }

  return (
    <>
      <Helmet>
        <title>{service.title} - Netcom Activ SRL</title>
        <meta name="description" content={service.description} />
      </Helmet>
      <div className="py-20 section-bg">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6"
        >
          <div className="mb-8">
            <Link to="/#services" className="flex items-center text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Înapoi la Servicii
            </Link>
          </div>
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">{service.title}</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{service.description}</p>
          </div>
          <div className="space-y-16">
            {service.sections.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}
              >
                <div className={index % 2 !== 0 ? 'lg:col-start-2' : ''}>
                  <img  className="rounded-2xl shadow-2xl w-full h-80 object-cover" alt={item.imageAlt} src="https://images.unsplash.com/photo-1598020856638-cbc3b47bbada" />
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

export default IntegrationServiceDetail;
