import { MessageCircle, Mail, Clock, MapPin } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { WHATSAPP_NUMBER, SUPPORT_EMAIL, RESPONSE_TIME } from '../content/contact';

export default function ContactUsPage() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Hi, I need help with the Instagram promotion platform.');
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-muted/20 to-muted/40 py-16">
        <div className="container mx-auto px-4 text-center">
          <MessageCircle className="mx-auto mb-4 h-16 w-16 text-foreground" />
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">Contact Us</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Have questions? Need help? We're here to assist you. Reach out via WhatsApp for the fastest response.
          </p>
        </div>
      </section>

      {/* WhatsApp Support CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="mx-auto max-w-2xl border-2 border-foreground">
            <CardHeader className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <MessageCircle className="h-10 w-10 text-foreground" />
                </div>
              </div>
              <CardTitle className="text-2xl">WhatsApp Support</CardTitle>
              <CardDescription className="text-base">
                Get instant help on WhatsApp. Our team is ready to answer your questions and guide you through the
                process.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg bg-muted/50 p-6 text-center">
                <p className="mb-2 text-sm font-medium text-muted-foreground">Message us on WhatsApp</p>
                <p className="mb-4 text-2xl font-bold">{WHATSAPP_NUMBER}</p>
                <Button onClick={handleWhatsAppClick} size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Chat on WhatsApp
                </Button>
              </div>

              <div className="space-y-3 text-sm text-muted-foreground">
                <p className="font-semibold text-foreground">Why WhatsApp?</p>
                <ul className="space-y-2">
                  <li>✓ Fastest response time (usually within 1-2 hours)</li>
                  <li>✓ Easy to share screenshots and details</li>
                  <li>✓ Direct communication with our team</li>
                  <li>✓ Most convenient for Indian users</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Other Contact Methods */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">Other Ways to Reach Us</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardContent className="p-6 text-center">
                <Mail className="mx-auto mb-4 h-10 w-10 text-foreground" />
                <h3 className="mb-2 font-semibold">Email Support</h3>
                <p className="mb-3 text-sm text-muted-foreground">For detailed enquiries or documentation</p>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-sm font-medium text-foreground hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                <p className="mt-3 text-xs text-muted-foreground">Response time: 24-48 hours</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="mx-auto mb-4 h-10 w-10 text-foreground" />
                <h3 className="mb-2 font-semibold">Response Time</h3>
                <p className="mb-3 text-sm text-muted-foreground">{RESPONSE_TIME}</p>
                <p className="text-xs text-muted-foreground">
                  We aim to respond as quickly as possible during business hours
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <MapPin className="mx-auto mb-4 h-10 w-10 text-foreground" />
                <h3 className="mb-2 font-semibold">Location</h3>
                <p className="mb-3 text-sm text-muted-foreground">Serving all of India</p>
                <p className="text-xs text-muted-foreground">
                  We work with brands and creators across the country
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Hint */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="mx-auto max-w-2xl">
            <CardHeader>
              <CardTitle>Before You Contact Us</CardTitle>
              <CardDescription>Here are answers to some common questions:</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="mb-1 font-semibold">How long does it take to get matched?</p>
                <p className="text-sm text-muted-foreground">
                  We typically send creator recommendations within 24-48 hours of receiving your enquiry.
                </p>
              </div>
              <div>
                <p className="mb-1 font-semibold">Is there a registration fee?</p>
                <p className="text-sm text-muted-foreground">
                  No, registration is completely free for both brands and creators.
                </p>
              </div>
              <div>
                <p className="mb-1 font-semibold">How do payments work?</p>
                <p className="text-sm text-muted-foreground">
                  All payments are handled directly between brands and creators. We don't process payments.
                </p>
              </div>
              <div>
                <p className="mb-1 font-semibold">Can I register as both brand and creator?</p>
                <p className="text-sm text-muted-foreground">
                  Yes, you can register for both if you have a brand and also create content.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
