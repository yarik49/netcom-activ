import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { PlusCircle, Calendar, User } from 'lucide-react';
import AddPostForm from '@/components/AddPostForm';
import { Link } from 'react-router-dom';

const initialPosts = [
  {
    id: 1,
    title: 'Ce este un UPS și cum funcționează?',
    author: 'Netcom Activ',
    date: '10.05.2024',
    summary: 'Un Uninterruptible Power Supply (UPS) este un dispozitiv care asigură alimentarea continuă cu energie electrică a echipamentelor conectate, protejându-le împotriva întreruperilor de curent și a fluctuațiilor de tensiune.',
    image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800&auto=format&fit=crop',
    content: 'Detalii complete despre funcționarea și beneficiile unui UPS...'
  },
  {
    id: 2,
    title: 'Avantajele sistemelor de automatizare în industrie',
    author: 'Netcom Activ',
    date: '02.04.2024',
    summary: 'Automatizarea industrială aduce numeroase beneficii, de la creșterea eficienței producției și reducerea costurilor operaționale, până la îmbunătățirea siguranței la locul de muncă.',
    image: 'https://images.unsplash.com/photo-1633493714962-e424888af4cf?w=800&auto=format&fit=crop',
    content: 'Explorăm impactul automatizării asupra proceselor industriale moderne...'
  }
];

function Blog() {
  const [isAddPostFormOpen, setAddPostFormOpen] = useState(false);
  const [posts, setPosts] = useState(() => {
    try {
      const savedPosts = localStorage.getItem('blogPosts');
      return savedPosts ? JSON.parse(savedPosts) : initialPosts;
    } catch (error) {
      console.error("Failed to parse posts from localStorage", error);
      return initialPosts;
    }
  });

  useEffect(() => {
    localStorage.setItem('blogPosts', JSON.stringify(posts));
  }, [posts]);

  const handlePostSubmit = (newPost) => {
    setPosts(prev => [newPost, ...prev]);
  };

  return (
    <>
      <Helmet>
        <title>Blog - Netcom Activ SRL</title>
        <meta name="description" content="Articole și noutăți despre instalații electrice, integrare sisteme și inovații în domeniul tehnic de la Netcom Activ." />
      </Helmet>
      <div className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">Noutăți și Articole</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explorați cele mai recente inovații și perspective din domeniul electric și al automatizărilor.
            </p>
          </motion.div>

          <div className="text-center mb-12">
            <Button
              onClick={() => setAddPostFormOpen(true)}
              size="lg"
              className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <PlusCircle className="mr-2 w-5 h-5" /> Adaugă Articol Nou
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Link to={`/blog/${post.id}`} state={{ post }}>
                  <div className="bg-card rounded-2xl overflow-hidden border hover:border-primary/20 transition-all duration-300 h-full flex flex-col shadow-md">
                    <img  className="w-full h-56 object-cover" alt={post.title} src="https://images.unsplash.com/photo-1621165031056-2fb2961935d1" />
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-card-foreground mb-3">{post.title}</h3>
                      <div className="flex items-center text-sm text-muted-foreground mb-4 space-x-4">
                          <div className="flex items-center">
                              <User className="w-4 h-4 mr-2" />
                              <span>{post.author}</span>
                          </div>
                          <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2" />
                              <span>{post.date}</span>
                          </div>
                      </div>
                      <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">{post.summary}</p>
                      <span className="font-semibold text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors duration-300">
                        Citește mai mult &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <AddPostForm open={isAddPostFormOpen} onOpenChange={setAddPostFormOpen} onPostSubmit={handlePostSubmit} />
    </>
  );
}

export default Blog;