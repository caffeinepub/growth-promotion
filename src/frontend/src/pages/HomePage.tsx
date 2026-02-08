import { useNavigate } from '@tanstack/react-router';
import { CheckCircle2, Users, TrendingUp, Shield, Zap, HandshakeIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export default function HomePage() {
  const navigate = useNavigate();

  const brandBenefits = [
    {
      icon: Users,
      title: 'Find Perfect Creators',
      description: 'Access creators with 5k-500k followers across all categories',
    },
    {
      icon: TrendingUp,
      title: 'Grow Your Brand',
      description: 'Reach targeted audiences through authentic Instagram promotions',
    },
    {
      icon: Shield,
      title: 'Transparent Pricing',
      description: 'Clear pricing and direct communication with creators',
    },
  ];

  const creatorBenefits = [
    {
      icon: Zap,
      title: 'Get Paid Collaborations',
      description: 'Connect with brands looking for creators like you',
    },
    {
      icon: HandshakeIcon,
      title: 'Direct Brand Deals',
      description: 'Work directly with brands and set your own rates',
    },
    {
      icon: CheckCircle2,
      title: 'Simple Process',
      description: 'Easy registration and quick responses via WhatsApp',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/20 to-muted/40 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                Connect Brands with Instagram Creators
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                India's trusted platform for paid Instagram promotions. Brands find creators, creators get paid
                collaborations. Simple, transparent, and effective.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button
                  size="lg"
                  onClick={() => navigate({ to: '/join-creator' })}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Join as Creator
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate({ to: '/hire-creators' })}
                  className="border-2"
                >
                  Hire Creators
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                ✓ No hidden fees &nbsp;&nbsp; ✓ WhatsApp support &nbsp;&nbsp; ✓ Quick responses
              </p>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/hero-collaboration.dim_1600x900.png"
                alt="Brand and creator collaboration"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits for Brands */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Benefits for Brands</h2>
            <p className="text-lg text-muted-foreground">
              Find the perfect creators to promote your products and services
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {brandBenefits.map((benefit, index) => (
              <Card key={index} className="border-2 transition-shadow hover:shadow-lg">
                <CardContent className="p-6">
                  <benefit.icon className="mb-4 h-12 w-12 text-foreground" />
                  <h3 className="mb-2 text-xl font-semibold">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button
              size="lg"
              onClick={() => navigate({ to: '/hire-creators' })}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Start Finding Creators
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits for Creators */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Benefits for Creators</h2>
            <p className="text-lg text-muted-foreground">
              Turn your Instagram influence into income with paid brand collaborations
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {creatorBenefits.map((benefit, index) => (
              <Card key={index} className="border-2 transition-shadow hover:shadow-lg">
                <CardContent className="p-6">
                  <benefit.icon className="mb-4 h-12 w-12 text-foreground" />
                  <h3 className="mb-2 text-xl font-semibold">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button
              size="lg"
              onClick={() => navigate({ to: '/join-creator' })}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Register as Creator
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Why Trust Us?</h2>
            <p className="text-lg text-muted-foreground">
              We make Instagram collaborations simple and transparent
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <CheckCircle2 className="h-8 w-8 text-foreground" />
                </div>
              </div>
              <h3 className="mb-2 font-semibold">Clear Communication</h3>
              <p className="text-sm text-muted-foreground">Direct contact between brands and creators</p>
            </div>
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <Shield className="h-8 w-8 text-foreground" />
                </div>
              </div>
              <h3 className="mb-2 font-semibold">Transparent Process</h3>
              <p className="text-sm text-muted-foreground">No hidden fees or surprise charges</p>
            </div>
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <Zap className="h-8 w-8 text-foreground" />
                </div>
              </div>
              <h3 className="mb-2 font-semibold">Quick Responses</h3>
              <p className="text-sm text-muted-foreground">Fast replies via WhatsApp support</p>
            </div>
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <Users className="h-8 w-8 text-foreground" />
                </div>
              </div>
              <h3 className="mb-2 font-semibold">India Focused</h3>
              <p className="text-sm text-muted-foreground">Built for Indian brands and creators</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-br from-muted/40 via-muted/20 to-background py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Ready to Get Started?</h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Join hundreds of brands and creators already collaborating on our platform
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              onClick={() => navigate({ to: '/join-creator' })}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              I'm a Creator
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate({ to: '/hire-creators' })}
              className="border-2"
            >
              I'm a Brand
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
