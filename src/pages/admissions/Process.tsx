import { Link } from "react-router-dom";
import { FileText, Phone, ClipboardCheck, GraduationCap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const AdmissionProcess = () => {
  const steps = [
    {
      number: "01",
      title: "Check Eligibility",
      description: "Verify that you meet the eligibility criteria for B.Pharm or D.Pharm program.",
      link: "/admissions/eligibility",
    },
    {
      number: "02",
      title: "Prepare Documents",
      description: "Gather all required documents including mark sheets, certificates, and photographs.",
    },
    {
      number: "03",
      title: "Submit Application",
      description: "Contact the admission office or apply through the official counselling process.",
    },
    {
      number: "04",
      title: "Complete Admission",
      description: "Complete formalities including document verification and fee payment.",
    },
  ];

  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Admission Process</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            Follow these steps to begin your journey at Tahira Institute of Medical Sciences.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid gap-6">
              {steps.map((step, index) => (
                <Card key={index} className="card-shadow">
                  <CardContent className="flex items-start gap-6 py-6">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-2xl font-bold text-primary">{step.number}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-serif mb-2">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                      {step.link && (
                        <Button asChild variant="link" className="px-0 mt-2 text-primary">
                          <Link to={step.link}>
                            View Details <ArrowRight className="ml-1 h-4 w-4" />
                          </Link>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Available */}
      <section className="py-16 section-gradient">
        <div className="container">
          <h2 className="text-2xl font-serif text-center mb-8">Programs Available for Admission</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="card-shadow border-t-4 border-t-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <GraduationCap className="h-6 w-6 text-primary" />
                  B.Pharm
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Duration: 4 Years</li>
                  <li>• Affiliation: AKTU, Lucknow</li>
                  <li>• Admission: Through AKTU/UPSEE Counselling</li>
                </ul>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/academics/bpharm">Program Details</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="card-shadow border-t-4 border-t-secondary">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <FileText className="h-6 w-6 text-secondary" />
                  D.Pharm
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Duration: 2 Years</li>
                  <li>• Affiliation: BTE, Lucknow</li>
                  <li>• Admission: Through State/BTE Counselling</li>
                </ul>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/academics/dpharm">Program Details</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <ClipboardCheck className="h-6 w-6 text-primary" />
                  Required Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid sm:grid-cols-2 gap-3 text-muted-foreground">
                  {[
                    "10th Mark Sheet & Certificate",
                    "12th Mark Sheet & Certificate",
                    "Transfer Certificate",
                    "Migration Certificate",
                    "Character Certificate",
                    "Passport Size Photographs",
                    "Aadhar Card",
                    "Caste Certificate (if applicable)",
                    "Income Certificate (if applicable)",
                    "Counselling Allotment Letter",
                  ].map((doc, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary"></span>
                      {doc}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-muted-foreground mt-4 italic">
                  Note: Original documents are required for verification at the time of admission.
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
              <h2 className="text-2xl font-serif mb-4">Need Admission Assistance?</h2>
              <p className="text-muted-foreground mb-6">
                Contact our admission office for any queries regarding the admission process.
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

export default AdmissionProcess;
