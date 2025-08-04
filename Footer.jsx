
import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Github, Twitter, Linkedin } from 'lucide-react';

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <img src="https://horizons-cdn.hostinger.com/941729b8-380b-4c60-a365-4e2abddc1ac4/fd113ac7b4b23b61f7c1c0acee8ff1f1.png" alt="Netcom Activ Logo" className="h-10" />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              {t('heroSubtitle').substring(0, 100)}...
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>
          
          <div>
            <span className="text-foreground font-semibold mb-4 block">{t('footerServices')}</span>
            <ul className="space-y-3 text-muted-foreground text-sm">
              <li><Link to="/servicii/consultanta" className="hover:text-primary transition-colors">{t('footerConsulting')}</Link></li>
              <li><Link to="/integrare/securitate" className="hover:text-primary transition-colors">{t('serviceIntegrationTitle')}</Link></li>
              <li><Link to="/servicii/suport-operational" className="hover:text-primary transition-colors">{t('footerSupport')}</Link></li>
              <li><Link to="/integrare/fibra-optica" className="hover:text-primary transition-colors">Fibră Optică</Link></li>
            </ul>
          </div>
          
          <div>
            <span className="text-foreground font-semibold mb-4 block">{t('footerCompany')}</span>
            <ul className="space-y-3 text-muted-foreground text-sm">
              <li><a href="/#about" className="hover:text-primary transition-colors">{t('footerAbout')}</a></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors">{t('footerBlog')}</Link></li>
              <li><Link to="/recenzii" className="hover:text-primary transition-colors">{t('footerReviews')}</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cariere</a></li>
            </ul>
          </div>
          
          <div>
             <span className="text-foreground font-semibold mb-4 block">{t('contact')}</span>
             <ul className="space-y-3 text-muted-foreground text-sm">
              <li className="font-semibold text-foreground">Netcom Activ SRL</li>
              <li>Str. Universității, Nr. 15</li>
              <li>Suceava, România</li>
              <li className="pt-2">
                <a href="tel:+40230520520" className="hover:text-primary transition-colors">0230 520 520</a>
              </li>
              <li>
                <a href="mailto:office@netcom-activ.ro" className="hover:text-primary transition-colors">office@netcom-activ.ro</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>
            {t('footerRights')}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
