import { useState } from 'react';
import { CheckCircle2, Instagram, Users, TrendingUp, DollarSign } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useCreatorRegistration } from '../hooks/useCreatorRegistration';
import { validateCreatorForm } from '../lib/validation';
import { Alert, AlertDescription } from '../components/ui/alert';

export default function JoinAsCreatorPage() {
  const { submitRegistration, isLoading, isSuccess, error } = useCreatorRegistration();
  const [formData, setFormData] = useState({
    name: '',
    instagramUsername: '',
    followers: '',
    category: '',
    price: '',
    whatsapp: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const categories = [
    'Fashion & Lifestyle',
    'Food & Cooking',
    'Travel & Adventure',
    'Fitness & Health',
    'Beauty & Makeup',
    'Technology & Gadgets',
    'Business & Finance',
    'Entertainment & Comedy',
    'Education & Learning',
    'Art & Photography',
    'Other',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    const validation = validateCreatorForm(formData);
    if (!validation.isValid) {
      setFormErrors(validation.errors);
      return;
    }

    await submitRegistration({
      name: formData.name,
      instagramUsername: formData.instagramUsername,
      followers: BigInt(formData.followers),
      category: formData.category,
      price: BigInt(formData.price),
      whatsapp: formData.whatsapp,
    });
  };

  const benefits = [
    {
      icon: DollarSign,
      title: 'Earn Money',
      description: 'Get paid for promoting brands you love',
    },
    {
      icon: Users,
      title: 'Direct Brand Deals',
      description: 'Work directly with brands, no middleman',
    },
    {
      icon: TrendingUp,
      title: 'Grow Your Profile',
      description: 'Collaborate with quality brands and grow your audience',
    },
    {
      icon: CheckCircle2,
      title: 'Simple Process',
      description: 'Register once, get matched with brands via WhatsApp',
    },
  ];

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-20">
        <Card className="mx-auto max-w-2xl border-2 border-foreground">
          <CardHeader className="text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <CheckCircle2 className="h-10 w-10 text-foreground" />
              </div>
            </div>
            <CardTitle className="text-2xl">Registration Successful!</CardTitle>
            <CardDescription className="text-base">
              Thank you for joining our creator community. We'll review your profile and contact you on WhatsApp within
              24-48 hours with brand collaboration opportunities.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-muted/50 p-4">
              <h3 className="mb-2 font-semibold">What happens next?</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ We'll verify your Instagram profile</li>
                <li>✓ Match you with relevant brands</li>
                <li>✓ Contact you on WhatsApp with opportunities</li>
                <li>✓ You choose which brands to work with</li>
              </ul>
            </div>
            <Button
              onClick={() => window.location.reload()}
              variant="outline"
              className="w-full"
            >
              Register Another Creator
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-muted/20 to-muted/40 py-16">
        <div className="container mx-auto px-4 text-center">
          <Instagram className="mx-auto mb-4 h-16 w-16 text-foreground" />
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">Join as Creator</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Turn your Instagram influence into income. Connect with brands looking for creators like you.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-3xl font-bold">Why Join Our Platform?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <benefit.icon className="mx-auto mb-3 h-10 w-10 text-foreground" />
                  <h3 className="mb-2 font-semibold">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <Card className="mx-auto max-w-2xl">
            <CardHeader>
              <CardTitle className="text-2xl">Creator Registration</CardTitle>
              <CardDescription>
                Fill in your details below. We'll contact you on WhatsApp with brand collaboration opportunities.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-6">
                  <AlertDescription>
                    Unable to submit registration. Please check your details and try again.
                  </AlertDescription>
                </Alert>
              )}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={formErrors.name ? 'border-destructive' : ''}
                  />
                  {formErrors.name && <p className="text-sm text-destructive">{formErrors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="instagramUsername">
                    Instagram Username <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="instagramUsername"
                    placeholder="@yourusername"
                    value={formData.instagramUsername}
                    onChange={(e) => setFormData({ ...formData, instagramUsername: e.target.value })}
                    className={formErrors.instagramUsername ? 'border-destructive' : ''}
                  />
                  <p className="text-xs text-muted-foreground">Enter your Instagram handle (with or without @)</p>
                  {formErrors.instagramUsername && (
                    <p className="text-sm text-destructive">{formErrors.instagramUsername}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="followers">
                    Number of Followers <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="followers"
                    type="number"
                    placeholder="e.g., 25000"
                    value={formData.followers}
                    onChange={(e) => setFormData({ ...formData, followers: e.target.value })}
                    className={formErrors.followers ? 'border-destructive' : ''}
                  />
                  <p className="text-xs text-muted-foreground">We work with creators having 5,000 to 500,000 followers</p>
                  {formErrors.followers && <p className="text-sm text-destructive">{formErrors.followers}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">
                    Content Category <span className="text-destructive">*</span>
                  </Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger className={formErrors.category ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select your main category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formErrors.category && <p className="text-sm text-destructive">{formErrors.category}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">
                    Price per Post (₹) <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="e.g., 5000"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className={formErrors.price ? 'border-destructive' : ''}
                  />
                  <p className="text-xs text-muted-foreground">Your rate for one Instagram post (in Indian Rupees)</p>
                  {formErrors.price && <p className="text-sm text-destructive">{formErrors.price}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsapp">
                    WhatsApp Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    placeholder="+91 9876543210"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className={formErrors.whatsapp ? 'border-destructive' : ''}
                  />
                  <p className="text-xs text-muted-foreground">Include country code (e.g., +91 for India)</p>
                  {formErrors.whatsapp && <p className="text-sm text-destructive">{formErrors.whatsapp}</p>}
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? 'Submitting...' : 'Register as Creator'}
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  By registering, you agree to our terms and conditions
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
