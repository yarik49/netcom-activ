import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useTranslation } from 'react-i18next';

function Header({ handleContactClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslation();
  const location = useLocation();

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const navLinks = [
    { to: '/', text: t('navHome'), key: 'navHome' },
    { to: '/#services', text: t('navServices'), key: 'navServices' },
    { to: '/#about', text: t('navAbout'), key: 'navAbout' },
    { to: '/blog', text: t('navBlog'), key: 'navBlog' },
    { to: '/recenzii', text: t('navReviews'), key: 'navReviews' },
  ];

  const NavItem = ({ to, children, onClick }) => {
    const isAnchorLink = to.startsWith('/#');
    
    const handleClick = (e) => {
      if (onClick) onClick();
      if (isAnchorLink) {
        e.preventDefault();
        const id = to.substring(2);
        const element = document.getElementById(id);
        if (location.pathname !== '/') {
          window.location.href = to;
        } else if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    if (isAnchorLink) {
      return <a href={to} onClick={handleClick} className="text-foreground hover:text-primary/80 transition-colors">{children}</a>;
    }

    return (
      <NavLink 
        to={to} 
        onClick={onClick} 
        className={({ isActive }) => 
          `text-foreground hover:text-primary/80 transition-colors ${isActive ? 'text-blue-500 dark:text-blue-400 font-semibold' : ''}`
        }
        end={to === '/'}
      >
        {children}
      </NavLink>
    );
  };

  return (
    <motion.header 
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <Link to="/">
              <img src="https://horizons-cdn.hostinger.com/941729b8-380b-4c60-a365-4e2abddc1ac4/fd113ac7b4b23b61f7c1c0acee8ff1f1.png" alt="Netcom Activ Logo" className="h-12" />
            </Link>
          </motion.div>
          
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map(link => (
              <NavItem key={link.key} to={link.to}>{link.text}</NavItem>
            ))}
            <ThemeToggle />
            <LanguageToggle />
            <Button 
              onClick={handleContactClick}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-2 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {t('contact')}
            </Button>
          </nav>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
            <Button onClick={toggleMobileMenu} variant="ghost" size="icon">
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              <span className="sr-only">Deschide meniul</span>
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-lg border-t"
          >
            <nav className="flex flex-col items-center space-y-4 py-8">
              {navLinks.map(link => (
                <NavItem key={link.key} to={link.to} onClick={toggleMobileMenu}>{link.text}</NavItem>
              ))}
              <Button 
                onClick={() => { handleContactClick(); toggleMobileMenu(); }}
                className="mt-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {t('contact')}
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Header;