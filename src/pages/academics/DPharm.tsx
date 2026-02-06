import { Link } from "react-router-dom";
import { FlaskConical, Clock, Award, BookOpen, Building, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const DPharm = () => {
  const subjects = [
    "Pharmaceutics",
    "Pharmaceutical Chemistry",
    "Pharmacology",
    "Biochemistry & Clinical Pathology",
    "Human Anatomy & Physiology",
    "Health Education & Community Pharmacy",
    "Pharmacognosy",
    "Drug Store & Business Management",
  ];

  const careerOptions = [
    "Retail Pharmacy",
    "Hospital Pharmacy",
    "Pharmaceutical Companies",
    "Drug Inspector (after further qualification)",
    "Medical Representative",
    "Pharmacy Technician",
    "Higher Studies (B.Pharm Lateral Entry)",
    "Own Pharmacy Business",
  ];

  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-14 w-14 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <FlaskConical className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold">Diploma in Pharmacy</h1>
              <p className="text-lg opacity-90">D.Pharm – 2 Years Program</p>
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
                The Diploma in Pharmacy (D.Pharm) is a two-year professional diploma program that provides fundamental education and training in pharmaceutical sciences. This program is designed to prepare students for entry-level positions in pharmacy practice and the pharmaceutical industry.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The D.Pharm program at TIMS is approved by the Pharmacy Council of India (PCI) and is affiliated to the Board of Technical Education (BTE), Lucknow. The program emphasizes practical skills and knowledge required for community and hospital pharmacy practice.
              </p>

              <div className="space-y-4 mt-8">
                <h3 className="text-xl font-serif">Key Subjects</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {subjects.map((subject, index) => (
                    <div key={index} className="flex items-center gap-2 text-muted-foreground">
                      <BookOpen className="h-4 w-4 text-secondary shrink-0" />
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

              <Card className="mt-8 bg-muted/50 border-none">
                <CardContent className="pt-6">
                  <h4 className="font-serif font-bold mb-2">Lateral Entry to B.Pharm</h4>
                  <p className="text-sm text-muted-foreground">
                    After successful completion of D.Pharm, students are eligible for lateral entry to the second year of B.Pharm program as per AKTU norms.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="card-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">Program Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-secondary mt-0.5" />
                    <div>
                      <p className="font-medium">Duration</p>
                      <p className="text-sm text-muted-foreground">2 Years</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="h-5 w-5 text-secondary mt-0.5" />
                    <div>
                      <p className="font-medium">Affiliation</p>
                      <p className="text-sm text-muted-foreground">BTE, Lucknow</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="h-5 w-5 text-secondary mt-0.5" />
                    <div>
                      <p className="font-medium">Approval</p>
                      <p className="text-sm text-muted-foreground">PCI Approved</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building className="h-5 w-5 text-secondary mt-0.5" />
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
                  <p>• Admission as per BTE/State counselling norms</p>
                </CardContent>
              </Card>

              <Card className="card-shadow bg-muted/50">
                <CardContent className="pt-6 text-center">
                  <h4 className="font-serif font-bold mb-2">Interested in D.Pharm?</h4>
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

      {/* Practical Training */}
      <section className="py-16 section-gradient">
        <div className="container">
          <h2 className="text-2xl font-serif text-center mb-8">Practical Training</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FlaskConical, title: "Pharmacy Practice Lab" },
              { icon: Stethoscope, title: "Hospital Training" },
              { icon: Building, title: "Drug Store Internship" },
              { icon: BookOpen, title: "Project Work" },
            ].map((item, index) => (
              <Card key={index} className="text-center border-none shadow-none">
                <CardContent className="pt-6">
                  <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-6 w-6 text-secondary" />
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

export default DPharm;
