import { Link } from "react-router-dom";
import { GraduationCap, Clock, Award, BookOpen, FlaskConical, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const BPharm = () => {
  const subjects = [
    "Pharmaceutics",
    "Pharmaceutical Chemistry",
    "Pharmacology",
    "Pharmacognosy",
    "Pharmaceutical Analysis",
    "Hospital & Clinical Pharmacy",
    "Pharmaceutical Jurisprudence",
    "Pharmaceutical Management",
  ];

  const careerOptions = [
    "Pharmaceutical Industry",
    "Hospital Pharmacy",
    "Retail Pharmacy",
    "Drug Regulatory Affairs",
    "Research & Development",
    "Quality Control & Assurance",
    "Medical Writing",
    "Higher Studies (M.Pharm, MBA, etc.)",
  ];

  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-14 w-14 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <GraduationCap className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold">Bachelor of Pharmacy</h1>
              <p className="text-lg opacity-90">B.Pharm – 4 Years Program</p>
            </div>
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-16">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-serif">Program Overview</h2>
              <p className="text-muted-foreground leading-relaxed">
                The Bachelor of Pharmacy (B.Pharm) is a four-year undergraduate degree program that provides comprehensive education in pharmaceutical sciences. This program is designed to prepare students for various roles in the pharmaceutical industry, healthcare sector, and research organizations.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The B.Pharm program at TIMS is approved by the Pharmacy Council of India (PCI) and AICTE, and is affiliated to Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow. The curriculum is designed as per the guidelines of PCI and includes both theoretical and practical components.
              </p>

              <div className="space-y-4 mt-8">
                <h3 className="text-xl font-serif">Key Subjects</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {subjects.map((subject, index) => (
                    <div key={index} className="flex items-center gap-2 text-muted-foreground">
                      <BookOpen className="h-4 w-4 text-primary shrink-0" />
                      <span>{subject}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 mt-8">
                <h3 className="text-xl font-serif">Career Opportunities</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {careerOptions.map((option, index) => (
                    <div key={index} className="flex items-center gap-2 text-muted-foreground">
                      <span className="h-2 w-2 rounded-full bg-secondary shrink-0"></span>
                      <span>{option}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="card-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">Program Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Duration</p>
                      <p className="text-sm text-muted-foreground">4 Years (8 Semesters)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Affiliation</p>
                      <p className="text-sm text-muted-foreground">AKTU, Lucknow</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Approvals</p>
                      <p className="text-sm text-muted-foreground">PCI & AICTE Approved</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Mode</p>
                      <p className="text-sm text-muted-foreground">Full-time, Regular</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">Eligibility</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>• Passed 10+2 examination with Physics, Chemistry, and Biology/Mathematics</p>
                  <p>• Minimum aggregate marks as per regulatory requirements</p>
                  <p>• Admission as per AKTU/State counselling norms</p>
                </CardContent>
              </Card>

              <Card className="card-shadow bg-muted/50">
                <CardContent className="pt-6 text-center">
                  <h4 className="font-serif font-bold mb-2">Interested in B.Pharm?</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get detailed information about admissions
                  </p>
                  <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Link to="/admissions/process">Apply Now</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 section-gradient">
        <div className="container">
          <h2 className="text-2xl font-serif text-center mb-8">Learning Facilities</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FlaskConical, title: "Modern Laboratories" },
              { icon: BookOpen, title: "Library Resources" },
              { icon: Building, title: "Lecture Halls" },
              { icon: Award, title: "Industry Exposure" },
            ].map((item, index) => (
              <Card key={index} className="text-center border-none shadow-none">
                <CardContent className="pt-6">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-medium text-foreground">{item.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BPharm;
