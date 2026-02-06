import { Link } from "react-router-dom";
import { IndianRupee, AlertCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Layout from "@/components/layout/Layout";

const Fees = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Fee Structure</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            Information about fees for B.Pharm and D.Pharm programs at TIMS.
          </p>
        </div>
      </section>

      {/* Fee Information */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <Alert className="border-accent/50 bg-accent/5">
              <AlertCircle className="h-5 w-5 text-accent" />
              <AlertDescription className="text-foreground">
                <strong>Important:</strong> Fee structure is subject to change as per the directives of AKTU, BTE, and state government. Please contact the admission office for the latest fee details.
              </AlertDescription>
            </Alert>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="card-shadow">
                <CardHeader className="bg-primary/5">
                  <CardTitle className="flex items-center gap-3">
                    <IndianRupee className="h-6 w-6 text-primary" />
                    B.Pharm Fees
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <p className="text-muted-foreground text-sm">
                    Fee for Bachelor of Pharmacy program is as per the norms prescribed by Fee Fixation Committee and AKTU for the respective academic session.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Tuition Fee</span>
                      <span className="font-medium">As per AKTU norms</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Development Fee</span>
                      <span className="font-medium">As applicable</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Other Charges</span>
                      <span className="font-medium">As applicable</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground italic">
                    * Contact admission office for detailed fee breakup
                  </p>
                </CardContent>
              </Card>

              <Card className="card-shadow">
                <CardHeader className="bg-secondary/5">
                  <CardTitle className="flex items-center gap-3">
                    <IndianRupee className="h-6 w-6 text-secondary" />
                    D.Pharm Fees
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <p className="text-muted-foreground text-sm">
                    Fee for Diploma in Pharmacy program is as per the norms prescribed by Fee Fixation Committee and BTE for the respective academic session.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Tuition Fee</span>
                      <span className="font-medium">As per BTE norms</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Development Fee</span>
                      <span className="font-medium">As applicable</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Other Charges</span>
                      <span className="font-medium">As applicable</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground italic">
                    * Contact admission office for detailed fee breakup
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Additional Information */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Fee Payment Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                    Fee is payable at the beginning of each academic year/semester.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                    Payment can be made through Demand Draft or online transfer.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                    Scholarships are available for eligible students as per government schemes.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                    Anti-ragging fee and caution money are refundable as per norms.
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Scholarship Info */}
            <Card className="card-shadow bg-muted/50">
              <CardContent className="py-6">
                <h3 className="font-serif font-bold text-lg mb-3">Scholarships</h3>
                <p className="text-muted-foreground text-sm">
                  Students belonging to SC/ST/OBC and other categories may be eligible for government scholarships as per the norms of the State Government and Central Government schemes. Students are advised to apply for scholarships through the official scholarship portal.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 section-gradient">
        <div className="container">
          <Card className="max-w-2xl mx-auto card-shadow">
            <CardContent className="text-center py-10">
              <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-serif mb-4">Get Latest Fee Details</h2>
              <p className="text-muted-foreground mb-6">
                For the most current fee structure and payment options, please contact our admission office.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <a href="tel:+917860021723">Call: +91-7860021723</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="mailto:timsgida@gmail.com">Email Us</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Fees;
