import { Link } from '@tanstack/react-router';
import { SiInstagram } from 'react-icons/si';
import { Heart } from 'lucide-react';
import { SITE_NAME } from '../content/brand';

export default function SiteFooter() {
  const footerLinks = [
    { label: 'Home', path: '/' },
    { label: 'Join as Creator', path: '/join-creator' },
    { label: 'Hire Creators', path: '/hire-creators' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Terms & Disclaimer', path: '/terms' },
  ];

  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/generated/logo-instapromo.dim_512x512.png"
                alt={SITE_NAME}
                className="h-10 w-10 rounded-lg"
              />
              <span className="text-lg font-bold">{SITE_NAME}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Connecting Indian brands with talented Instagram creators for authentic paid collaborations.
            </p>
            <div className="flex items-center gap-2 text-muted-foreground">
              <SiInstagram className="h-5 w-5" />
              <span className="text-sm">Instagram Promotion Platform</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Disclaimer */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Trust & Transparency</h3>
            <p className="text-sm text-muted-foreground">
              We connect brands and creators. All collaborations and payments are handled directly between parties.
            </p>
            <p className="text-xs text-muted-foreground">
              Not affiliated with Instagram or Meta.{' '}
              <Link to="/terms" className="underline hover:text-foreground">
                Read full disclaimer
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2026. Built with <Heart className="inline h-4 w-4 fill-foreground text-foreground" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline hover:text-foreground"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
