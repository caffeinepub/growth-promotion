import { Users, Target, Shield, Zap, Heart, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { SITE_NAME, ALTERNATIVE_NAMES } from '../content/brand';

export default function AboutUsPage() {
  const trustPoints = [
    {
      icon: Shield,
      title: 'Transparent & Honest',
      description: 'Clear pricing, no hidden fees. All terms discussed upfront between brands and creators.',
    },
    {
      icon: Zap,
      title: 'Quick & Responsive',
      description: 'Fast responses via WhatsApp. We value your time and ensure smooth communication.',
    },
    {
      icon: Heart,
      title: 'India-Focused',
      description: 'Built specifically for Indian brands and creators. We understand the local market.',
    },
    {
      icon: CheckCircle2,
      title: 'Quality Matches',
      description: 'We carefully match brands with creators to ensure authentic and effective collaborations.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-muted/20 to-muted/40 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">About {SITE_NAME}</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Connecting Indian brands with talented Instagram creators for authentic paid collaborations
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-center text-3xl font-bold">Our Mission</h2>
            <p className="mb-4 text-lg text-muted-foreground">
              We believe in the power of authentic Instagram collaborations. Our platform makes it simple for brands to
              find the right creators and for creators to get paid for their influence.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're a small business looking to grow your reach or a creator wanting to monetize your
              Instagram presence, we're here to help you succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">Who We Serve</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-2">
              <CardContent className="p-8">
                <Target className="mb-4 h-12 w-12 text-foreground" />
                <h3 className="mb-3 text-2xl font-semibold">For Brands</h3>
                <p className="mb-4 text-muted-foreground">
                  We work with small and medium-sized brands across India who want to reach their target audience
                  through Instagram influencer marketing.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ Startups and growing businesses</li>
                  <li>✓ E-commerce brands</li>
                  <li>✓ Local and regional businesses</li>
                  <li>✓ Service providers</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-8">
                <Users className="mb-4 h-12 w-12 text-foreground" />
                <h3 className="mb-3 text-2xl font-semibold">For Creators</h3>
                <p className="mb-4 text-muted-foreground">
                  We connect with Instagram creators who have built engaged audiences and want to earn money through
                  brand collaborations.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ Creators with 5,000 to 500,000 followers</li>
                  <li>✓ All content categories welcome</li>
                  <li>✓ Authentic and engaged audiences</li>
                  <li>✓ Professional and reliable creators</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust Points */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">Why Trust Us?</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map((point, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <point.icon className="mx-auto mb-4 h-10 w-10 text-foreground" />
                  <h3 className="mb-2 font-semibold">{point.title}</h3>
                  <p className="text-sm text-muted-foreground">{point.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Name Options */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold">Platform Name Options</h2>
            <p className="mb-8 text-muted-foreground">
              We considered several names for our platform. Here are the top three options:
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="border-2 border-foreground">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold">{SITE_NAME}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Current name</p>
                </CardContent>
              </Card>
              {ALTERNATIVE_NAMES.map((name, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold">{name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Alternative option</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-center text-3xl font-bold">How We Work</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                We act as a connector between brands and creators. Our role is to make introductions and facilitate
                communication, helping both parties find the right match for successful collaborations.
              </p>
              <p>
                All negotiations, agreements, and payments are handled directly between brands and creators. This keeps
                the process transparent and ensures both parties have full control over their collaboration terms.
              </p>
              <p>
                We provide support throughout the process via WhatsApp, ensuring quick responses and smooth
                communication for everyone involved.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
