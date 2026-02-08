import { useState } from 'react';
import { CheckCircle2, Search, MessageCircle, Handshake, Target } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useBrandEnquiry } from '../hooks/useBrandEnquiry';
import { validateBrandForm } from '../lib/validation';
import { Alert, AlertDescription } from '../components/ui/alert';

export default function HireCreatorsPage() {
  const { submitEnquiry, isLoading, isSuccess, error } = useBrandEnquiry();
  const [formData, setFormData] = useState({
    brandName: '',
    budget: '',
    promotionType: '',
    targetAudience: '',
    contact: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const promotionTypes = [
    'Instagram Post',
    'Instagram Story',
    'Instagram Reel',
    'Multiple Posts',
    'Long-term Partnership',
    'Product Review',
    'Giveaway/Contest',
    'Other',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    const validation = validateBrandForm(formData);
    if (!validation.isValid) {
      setFormErrors(validation.errors);
      return;
    }

    await submitEnquiry({
      brandName: formData.brandName,
      budget: BigInt(formData.budget),
      promotionType: formData.promotionType,
      targetAudience: formData.targetAudience,
      contact: formData.contact,
    });
  };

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
            <CardTitle className="text-2xl">Enquiry Submitted Successfully!</CardTitle>
            <CardDescription className="text-base">
              Thank you for your interest. Our team will review your requirements and send you a curated list of
              matching creators within 24-48 hours via WhatsApp or your preferred contact method.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-muted/50 p-4">
              <h3 className="mb-2 font-semibold">What happens next?</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ We'll analyze your requirements</li>
                <li>✓ Match you with suitable creators</li>
                <li>✓ Send you creator profiles and pricing</li>
                <li>✓ Help you connect directly with creators</li>
              </ul>
            </div>
            <Button
              onClick={() => window.location.reload()}
              variant="outline"
              className="w-full"
            >
              Submit Another Enquiry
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
          <Target className="mx-auto mb-4 h-16 w-16 text-foreground" />
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">Hire Instagram Creators</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Find the perfect creators to promote your brand. Reach your target audience through authentic Instagram
            collaborations.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">How It Works</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-xl font-bold">
                    1
                  </div>
                </div>
                <Search className="mx-auto mb-3 h-10 w-10 text-foreground" />
                <h3 className="mb-2 font-semibold">Tell Us Your Needs</h3>
                <p className="text-sm text-muted-foreground">
                  Fill out the form with your brand details, budget, and target audience
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-xl font-bold">
                    2
                  </div>
                </div>
                <MessageCircle className="mx-auto mb-3 h-10 w-10 text-foreground" />
                <h3 className="mb-2 font-semibold">Get Matched</h3>
                <p className="text-sm text-muted-foreground">
                  We'll send you profiles of creators that match your requirements within 24-48 hours
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-xl font-bold">
                    3
                  </div>
                </div>
                <Handshake className="mx-auto mb-3 h-10 w-10 text-foreground" />
                <h3 className="mb-2 font-semibold">Connect & Collaborate</h3>
                <p className="text-sm text-muted-foreground">
                  Choose creators you like and work directly with them on your campaign
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <Card className="mx-auto max-w-2xl">
            <CardHeader>
              <CardTitle className="text-2xl">Brand Enquiry Form</CardTitle>
              <CardDescription>
                Tell us about your brand and what you're looking for. We'll match you with the perfect creators.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-6">
                  <AlertDescription>
                    Unable to submit enquiry. Please check your details and try again.
                  </AlertDescription>
                </Alert>
              )}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="brandName">
                    Brand Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="brandName"
                    placeholder="Enter your brand name"
                    value={formData.brandName}
                    onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                    className={formErrors.brandName ? 'border-destructive' : ''}
                  />
                  {formErrors.brandName && <p className="text-sm text-destructive">{formErrors.brandName}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">
                    Budget (₹) <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="budget"
                    type="number"
                    placeholder="e.g., 50000"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className={formErrors.budget ? 'border-destructive' : ''}
                  />
                  <p className="text-xs text-muted-foreground">Your total budget for this campaign (in Indian Rupees)</p>
                  {formErrors.budget && <p className="text-sm text-destructive">{formErrors.budget}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="promotionType">
                    Promotion Type <span className="text-destructive">*</span>
                  </Label>
                  <Select value={formData.promotionType} onValueChange={(value) => setFormData({ ...formData, promotionType: value })}>
                    <SelectTrigger className={formErrors.promotionType ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select promotion type" />
                    </SelectTrigger>
                    <SelectContent>
                      {promotionTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formErrors.promotionType && <p className="text-sm text-destructive">{formErrors.promotionType}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="targetAudience">
                    Target Audience <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="targetAudience"
                    placeholder="Describe your target audience (age, location, interests, etc.)"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    className={formErrors.targetAudience ? 'border-destructive' : ''}
                    rows={4}
                  />
                  <p className="text-xs text-muted-foreground">
                    Help us find creators whose audience matches your target market
                  </p>
                  {formErrors.targetAudience && <p className="text-sm text-destructive">{formErrors.targetAudience}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact">
                    Contact (WhatsApp or Email) <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contact"
                    placeholder="+91 9876543210 or email@example.com"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    className={formErrors.contact ? 'border-destructive' : ''}
                  />
                  <p className="text-xs text-muted-foreground">We'll use this to send you creator recommendations</p>
                  {formErrors.contact && <p className="text-sm text-destructive">{formErrors.contact}</p>}
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? 'Submitting...' : 'Submit Enquiry'}
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  By submitting, you agree to our terms and conditions
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
