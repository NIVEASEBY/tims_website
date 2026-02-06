import { Link } from "react-router-dom";
import { Briefcase, Users, Building, GraduationCap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const Placement = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Placement</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            TIMS provides placement assistance to students through its dedicated Training & Placement Cell.
          </p>
        </div>
      </section>

      {/* Placement Overview */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-serif mb-4">Training & Placement Cell</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The Training & Placement Cell at TIMS works to provide students with career guidance, training, and placement opportunities in the pharmaceutical industry.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { icon: Briefcase, title: "Industry Connect", description: "Liaison with pharmaceutical companies" },
                { icon: Users, title: "Soft Skills", description: "Communication and personality development" },
                { icon: Building, title: "Campus Drives", description: "On-campus placement opportunities" },
                { icon: GraduationCap, title: "Career Guidance", description: "Counselling for career choices" },
              ].map((item, index) => (
                <Card key={index} className="text-center border-none shadow-none bg-muted/50">
                  <CardContent className="pt-6">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="card-shadow mb-8">
              <CardHeader>
                <CardTitle>Career Opportunities for Pharmacy Graduates</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Pharmacy graduates have diverse career opportunities in various sectors:
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Pharmaceutical Manufacturing Companies",
                    "Hospital & Clinical Pharmacy",
                    "Retail & Community Pharmacy",
                    "Drug Regulatory Affairs",
                    "Research & Development",
                    "Quality Control & Quality Assurance",
                    "Medical Writing & Documentation",
                    "Pharmacovigilance",
                    "Sales & Marketing",
                    "Academic Institutions",
                    "Government Sector (Drug Inspector, etc.)",
                    "Entrepreneurship (Own Pharmacy)",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary shrink-0"></span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="card-shadow mb-8">
              <CardHeader>
                <CardTitle>Placement Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  {[
                    "Resume building and interview preparation workshops",
                    "Guest lectures and industry expert sessions",
                    "Industrial visits and practical exposure",
                    "Mock interviews and group discussions",
                    "Coordination with recruiting companies",
                    "Guidance for competitive examinations and higher studies",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="card-shadow bg-muted/50">
              <CardContent className="py-8 text-center">
                <h3 className="font-serif font-bold text-xl mb-4">For Recruiters</h3>
                <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                  If you are a pharmaceutical company interested in recruiting from TIMS, please contact our Training & Placement Cell.
                </p>
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <a href="mailto:timsgida@gmail.com">
                    Contact Placement Cell
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Placement;
