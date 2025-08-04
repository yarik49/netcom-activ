import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { PlusCircle, Star, User } from 'lucide-react';
import AddReviewForm from '@/components/AddReviewForm';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

const initialTestimonials = [
  {
    name: "Client Partener",
    role: "Manager Proiect",
    review: "Colaborarea cu Netcom Activ a fost excepțională. Profesionalismul și expertiza lor în integrarea sistemelor complexe ne-au depășit așteptările. Recomand cu încredere!",
    rating: 5,
  },
  {
    name: "Beneficiar Industrial",
    role: "Director Tehnic",
    review: "Echipa Netcom a demonstrat o eficiență remarcabilă în modernizarea instalațiilor noastre electrice. Suportul lor operațional este prompt și de înaltă calitate.",
    rating: 5,
  },
  {
    name: "Dezvoltator Imobiliar",
    role: "CEO",
    review: "De la consultanță la implementare, Netcom Activ a fost un partener de încredere. Soluțiile lor inovatoare au adus o valoare adăugată semnificativă proiectului nostru.",
    rating: 5,
  },
];

function Reviews() {
  const [isReviewFormOpen, setReviewFormOpen] = useState(false);
  const [testimonials, setTestimonials] = useState(() => {
    try {
      const savedTestimonials = localStorage.getItem('testimonials');
      return savedTestimonials ? JSON.parse(savedTestimonials) : initialTestimonials;
    } catch (error) {
      console.error("Failed to parse testimonials from localStorage", error);
      return initialTestimonials;
    }
  });

  useEffect(() => {
    localStorage.setItem('testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  const handleReviewSubmit = (newReview) => {
    setTestimonials(prev => [newReview, ...prev]);
  };

  return (
    <>
      <Helmet>
        <title>Recenzii Clienți - Netcom Activ SRL</title>
        <meta name="description" content="Vedeți ce spun clienții noștri despre colaborarea cu Netcom Activ. Recenzii și testimoniale de la partenerii noștri." />
      </Helmet>
      <div className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">Recenziile Clienților Noștri</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Parteneriatele de lungă durată și succesul clienților sunt cea mai bună carte de vizită.
            </p>
          </motion.div>

          <div className="text-center mb-12">
            <Button
              onClick={() => setReviewFormOpen(true)}
              size="lg"
              className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <PlusCircle className="mr-2 w-5 h-5" /> Adaugă o recenzie
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card className="bg-card border h-full flex flex-col">
                  <CardHeader>
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-card-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                    <div className="flex">
                      {Array(testimonial.rating).fill(null).map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      ))}
                      {Array(5 - testimonial.rating).fill(null).map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-gray-500" />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground italic">"{testimonial.review}"</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <AddReviewForm open={isReviewFormOpen} onOpenChange={setReviewFormOpen} onReviewSubmit={handleReviewSubmit} />
    </>
  );
}

export default Reviews;