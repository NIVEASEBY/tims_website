import { Link } from "react-router-dom";
import { CheckCircle, GraduationCap, FlaskConical, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const Eligibility = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Eligibility Criteria</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            Review the eligibility requirements for admission to B.Pharm and D.Pharm programs.
          </p>
        </div>
      </section>

      {/* Eligibility Details */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* B.Pharm Eligibility */}
            <Card className="card-shadow border-t-4 border-t-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <GraduationCap className="h-6 w-6 text-primary" />
                  B.Pharm Eligibility
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">Educational Qualification</p>
                      <p className="text-sm text-muted-foreground">
                        Passed 10+2 examination with Physics, Chemistry, and Biology/Mathematics as main subjects from a recognized board.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">Minimum Marks</p>
                      <p className="text-sm text-muted-foreground">
                        As per the norms prescribed by AKTU and regulatory authorities for the respective admission year.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">Age Limit</p>
                      <p className="text-sm text-muted-foreground">
                        As per the norms of AKTU/PCI for the respective academic session.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">Admission Process</p>
                      <p className="text-sm text-muted-foreground">
                        Through AKTU/UPSEE Counselling or as per state admission norms.
                      </p>
                    </div>
                  </div>
                </div>
                <Button asChild variant="outline" className="w-full mt-4">
                  <Link to="/academics/bpharm">
                    View B.Pharm Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* D.Pharm Eligibility */}
            <Card className="card-shadow border-t-4 border-t-secondary">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <FlaskConical className="h-6 w-6 text-secondary" />
                  D.Pharm Eligibility
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">Educational Qualification</p>
                      <p className="text-sm text-muted-foreground">
                        Passed 10+2 examination with Physics, Chemistry, and Biology/Mathematics as main subjects from a recognized board.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">Minimum Marks</p>
                      <p className="text-sm text-muted-foreground">
                        As per the norms prescribed by BTE and PCI for the respective admission year.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">Age Limit</p>
                      <p className="text-sm text-muted-foreground">
                        As per the norms of BTE/PCI for the respective academic session.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">Admission Process</p>
                      <p className="text-sm text-muted-foreground">
                        Through BTE/State Counselling or as per state admission norms.
                      </p>
                    </div>
                  </div>
                </div>
                <Button asChild variant="outline" className="w-full mt-4">
                  <Link to="/academics/dpharm">
                    View D.Pharm Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Important Note */}
      <section className="py-16 section-gradient">
        <div className="container">
          <Card className="max-w-3xl mx-auto card-shadow">
            <CardContent className="py-8">
              <h3 className="text-xl font-serif mb-4 text-center">Important Notes</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0"></span>
                  Eligibility criteria may be updated as per the latest guidelines from regulatory authorities.
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0"></span>
                  Candidates are advised to check the official notifications from AKTU/BTE for the latest eligibility requirements.
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0"></span>
                  Relaxation in eligibility criteria for reserved categories as per government norms.
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0"></span>
                  For any queries regarding eligibility, please contact the admission office.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container text-center">
          <h2 className="text-2xl font-serif mb-4">Ready to Apply?</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            If you meet the eligibility criteria, proceed to learn about the admission process.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link to="/admissions/process">View Admission Process</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Eligibility;
