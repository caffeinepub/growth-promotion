import { AlertTriangle, FileText, Shield, Scale } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';

export default function TermsDisclaimerPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-muted/20 to-muted/40 py-16">
        <div className="container mx-auto px-4 text-center">
          <FileText className="mx-auto mb-4 h-16 w-16 text-foreground" />
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">Terms & Disclaimer</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Please read these terms carefully before using our platform
          </p>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <Alert className="mx-auto max-w-4xl border-2 border-foreground">
            <AlertTriangle className="h-5 w-5 text-foreground" />
            <AlertDescription className="text-base">
              <strong>Important:</strong> This platform is a connector service. We introduce brands to creators but do
              not guarantee results, handle payments, or take responsibility for the outcome of collaborations.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl space-y-8">
            {/* Disclaimer */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-6 w-6 text-foreground" />
                  Disclaimer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <div>
                  <h3 className="mb-2 font-semibold text-foreground">No Affiliation with Instagram or Meta</h3>
                  <p className="text-sm">
                    This platform is an independent service and is not affiliated with, endorsed by, or connected to
                    Instagram, Meta Platforms, Inc., or any of their subsidiaries. Instagram is a trademark of Meta
                    Platforms, Inc.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">No Guarantee of Results</h3>
                  <p className="text-sm">
                    We do not guarantee any specific results from brand-creator collaborations. Success depends on many
                    factors including content quality, audience engagement, timing, and market conditions. Past
                    performance does not guarantee future results.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">Connector Role Only</h3>
                  <p className="text-sm">
                    Our platform acts as a connector or introducer between brands and creators. We facilitate
                    introductions and provide a platform for communication, but we are not a party to any agreements
                    made between brands and creators.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">No Responsibility for Outcomes</h3>
                  <p className="text-sm">
                    We are not responsible for the quality of work, payment disputes, content issues, or any other
                    matters arising from collaborations between brands and creators. All such matters must be resolved
                    directly between the parties involved.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Terms of Use */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scale className="h-6 w-6 text-foreground" />
                  Terms of Use
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <div>
                  <h3 className="mb-2 font-semibold text-foreground">1. Platform Purpose</h3>
                  <p className="text-sm">
                    This platform is designed to connect brands with Instagram creators for paid promotional
                    collaborations. By using this platform, you agree to use it only for its intended purpose.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">2. User Responsibility</h3>
                  <ul className="list-inside list-disc space-y-1 text-sm">
                    <li>Provide accurate and truthful information in your registration</li>
                    <li>Maintain professional communication with other users</li>
                    <li>Comply with Instagram's terms of service and community guidelines</li>
                    <li>Respect intellectual property rights and privacy</li>
                    <li>Handle all agreements and payments directly with the other party</li>
                  </ul>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">3. Payments and Agreements</h3>
                  <p className="text-sm">
                    All payment terms, amounts, and methods are to be agreed upon directly between brands and creators.
                    Unless explicitly stated otherwise in a separate written agreement, we do not process payments,
                    hold funds, or take any commission from transactions.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">4. Content and Compliance</h3>
                  <p className="text-sm">
                    Creators must ensure all promotional content complies with applicable laws, including advertising
                    disclosure requirements. Brands must ensure their products and services are legal and properly
                    represented. Both parties must follow Instagram's branded content policies.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">5. Privacy and Data</h3>
                  <p className="text-sm">
                    We collect and store the information you provide during registration to facilitate connections
                    between brands and creators. We will not sell your personal information to third parties. By using
                    this platform, you consent to our collection and use of your information for this purpose.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">6. Limitation of Liability</h3>
                  <p className="text-sm">
                    To the maximum extent permitted by law, we are not liable for any direct, indirect, incidental,
                    special, or consequential damages arising from your use of this platform or any collaborations
                    arranged through it.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">7. Changes to Terms</h3>
                  <p className="text-sm">
                    We reserve the right to modify these terms at any time. Continued use of the platform after changes
                    constitutes acceptance of the modified terms.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">8. Governing Law</h3>
                  <p className="text-sm">
                    These terms are governed by the laws of India. Any disputes shall be subject to the exclusive
                    jurisdiction of the courts in India.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact for Questions */}
            <Card className="border-2 border-foreground">
              <CardContent className="p-6">
                <h3 className="mb-2 font-semibold">Questions About These Terms?</h3>
                <p className="text-sm text-muted-foreground">
                  If you have any questions about our terms or disclaimer, please contact us via WhatsApp or email. We're
                  happy to clarify any points.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
