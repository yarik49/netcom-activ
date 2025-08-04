import React, { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User } from 'lucide-react';

function BlogPost() {
  const { postId } = useParams();
  const location = useLocation();
  const [post, setPost] = useState(location.state?.post);

  useEffect(() => {
    if (!post) {
      const savedPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]');
      const currentPost = savedPosts.find(p => p.id.toString() === postId);
      setPost(currentPost);
    }
  }, [postId, post]);

  if (!post) {
    return <div className="container mx-auto px-6 py-20 text-center text-foreground">Se încarcă articolul...</div>;
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - Netcom Activ Blog</title>
        <meta name="description" content={post.summary} />
      </Helmet>
      <div className="py-20 bg-background">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6 max-w-4xl"
        >
          <div className="mb-8">
            <Link to="/blog" className="flex items-center text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Înapoi la Blog
            </Link>
          </div>
          <article className="prose dark:prose-invert prose-lg max-w-none text-foreground prose-headings:text-foreground prose-a:text-blue-500 dark:prose-a:text-blue-400 hover:prose-a:text-blue-600 dark:hover:prose-a:text-blue-300 prose-strong:text-foreground">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{post.title}</h1>
            <div className="flex items-center text-muted-foreground mb-8 space-x-6">
              <div className="flex items-center">
                <User className="w-5 h-5 mr-2" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                <span>{post.date}</span>
              </div>
            </div>
            <img  className="w-full rounded-2xl mb-8 shadow-lg" alt={post.title} src="https://images.unsplash.com/photo-1621165031056-2fb2961935d1" />
            <p className="lead text-xl mb-8">{post.summary}</p>
            <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }} />
          </article>
        </motion.div>
      </div>
    </>
  );
}

export default BlogPost;