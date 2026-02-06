import { Users, BookOpen, Award, GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const Faculty = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Faculty</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            Meet our dedicated and experienced faculty members committed to pharmaceutical education.
          </p>
        </div>
      </section>

      {/* Faculty Overview */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-serif mb-4">Our Teaching Staff</h2>
            <p className="text-muted-foreground">
              TIMS has a team of qualified and experienced faculty members who are dedicated to providing quality education in pharmaceutical sciences. Our faculty brings expertise from various specializations in pharmacy.
            </p>
          </div>

          {/* Faculty Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Users, title: "Experienced Faculty", description: "Qualified teaching professionals" },
              { icon: BookOpen, title: "Regular Updates", description: "Industry-relevant curriculum" },
              { icon: Award, title: "PCI Norms", description: "Faculty as per PCI requirements" },
              { icon: GraduationCap, title: "Mentorship", description: "Student-centric approach" },
            ].map((item, index) => (
              <Card key={index} className="text-center border-none shadow-none bg-muted/50">
                <CardContent className="pt-6">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Faculty Departments */}
          <div className="max-w-4xl mx-auto">
            <h3 className="text-xl font-serif text-center mb-8">Departments</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  department: "Pharmaceutics",
                  description: "Drug formulation, dosage forms, pharmaceutical technology, and drug delivery systems.",
                },
                {
                  department: "Pharmaceutical Chemistry",
                  description: "Medicinal chemistry, drug synthesis, and structure-activity relationships.",
                },
                {
                  department: "Pharmacology",
                  description: "Drug action, pharmacokinetics, pharmacodynamics, and toxicology.",
                },
                {
                  department: "Pharmacognosy",
                  description: "Natural products, herbal medicines, and phytochemistry.",
                },
              ].map((item, index) => (
                <Card key={index} className="card-shadow">
                  <CardContent className="pt-6">
                    <h4 className="font-serif font-bold text-lg mb-2 text-primary">{item.department}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Responsibilities */}
      <section className="py-16 section-gradient">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <Card className="card-shadow">
              <CardContent className="py-8">
                <h3 className="text-xl font-serif mb-6 text-center">Faculty Responsibilities</h3>
                <ul className="space-y-3 text-muted-foreground">
                  {[
                    "Delivering quality lectures and practical training as per curriculum",
                    "Mentoring and guiding students in academic and career matters",
                    "Conducting regular assessments and providing constructive feedback",
                    "Staying updated with the latest developments in pharmaceutical sciences",
                    "Contributing to research and academic activities",
                    "Supporting students in project work and internships",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-16">
        <div className="container">
          <p className="text-center text-muted-foreground text-sm max-w-2xl mx-auto">
            For detailed faculty information and to meet our teaching staff, please visit the campus or contact the administration office.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Faculty;
