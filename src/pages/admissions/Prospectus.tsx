import { FileText, Download, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const Prospectus = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Prospectus</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            Download the TIMS prospectus for detailed information about our programs and facilities.
          </p>
        </div>
      </section>

      {/* Prospectus Download */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <Card className="card-shadow">
              <CardContent className="text-center py-12">
                <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <FileText className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-2xl font-serif mb-4">TIMS Prospectus</h2>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  Our prospectus contains comprehensive information about B.Pharm and D.Pharm programs, admission process, fee structure, facilities, and more.
                </p>
                
                <div className="space-y-4">
                  <Button size="lg" className="gap-2" disabled>
                    <Download className="h-5 w-5" />
                    Download Prospectus (PDF)
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    Prospectus will be available for download soon.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Request Physical Copy */}
            <Card className="card-shadow mt-8">
              <CardContent className="py-8">
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-primary mt-1 shrink-0" />
                  <div>
                    <h3 className="font-serif font-bold text-lg mb-2">Request Physical Copy</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      You can request a physical copy of the prospectus by contacting our admission office. Visit our campus or call us to obtain the prospectus.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Button asChild variant="outline" size="sm">
                        <a href="tel:+917860021723">+91-7860021723</a>
                      </Button>
                      <Button asChild variant="outline" size="sm">
                        <a href="tel:+917607764379">+91-7607764379</a>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* What's in the Prospectus */}
            <Card className="card-shadow mt-8 bg-muted/50">
              <CardContent className="py-8">
                <h3 className="font-serif font-bold text-lg mb-4">What's Included in the Prospectus?</h3>
                <ul className="grid sm:grid-cols-2 gap-3 text-muted-foreground text-sm">
                  {[
                    "About TIMS",
                    "Vision & Mission",
                    "B.Pharm Program Details",
                    "D.Pharm Program Details",
                    "Admission Process",
                    "Eligibility Criteria",
                    "Fee Structure",
                    "Faculty Information",
                    "Infrastructure & Facilities",
                    "Laboratory Details",
                    "Placement Information",
                    "Campus Life",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Prospectus;
