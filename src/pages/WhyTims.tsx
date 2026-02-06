import { Link } from "react-router-dom";
import { Award, Users, Building, BookOpen, Target, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const WhyTims = () => {
  const reasons = [
    {
      icon: Award,
      title: "Approved Institution",
      description: "TIMS is approved by the Pharmacy Council of India (PCI) and AICTE, ensuring quality standards in pharmaceutical education.",
    },
    {
      icon: Building,
      title: "Modern Infrastructure",
      description: "Well-designed campus with spacious classrooms, well-equipped laboratories, library, and other essential facilities for effective learning.",
    },
    {
      icon: Users,
      title: "Experienced Faculty",
      description: "Qualified and dedicated faculty members who provide quality teaching and mentorship to students.",
    },
    {
      icon: BookOpen,
      title: "Practical Training",
      description: "Emphasis on practical learning through well-equipped laboratories and industry exposure.",
    },
    {
      icon: Target,
      title: "Career Support",
      description: "Training & Placement Cell that provides guidance and support for career development and placement opportunities.",
    },
    {
      icon: CheckCircle,
      title: "Recognized Degrees",
      description: "B.Pharm affiliated to AKTU and D.Pharm affiliated to BTE, Lucknow - widely recognized qualifications.",
    },
  ];

  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Why Choose TIMS?</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            Discover what makes Tahira Institute of Medical Sciences the right choice for your pharmaceutical education.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-serif mb-4">
                Your Gateway to a Career in Pharmaceutical Sciences
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                TIMS provides a nurturing environment that combines academic excellence with practical training to prepare students for successful careers in the pharmaceutical industry.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {reasons.map((reason, index) => (
                <Card key={index} className="card-shadow card-shadow-hover transition-all duration-300">
                  <CardContent className="pt-6">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <reason.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-serif font-bold text-lg mb-2">{reason.title}</h3>
                    <p className="text-sm text-muted-foreground">{reason.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location Advantage */}
      <section className="py-16 section-gradient">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <Card className="card-shadow">
              <CardContent className="py-8">
                <h3 className="text-xl font-serif mb-4 text-center">Strategic Location</h3>
                <p className="text-muted-foreground text-center mb-6">
                  Located in GIDA (Gorakhpur Industrial Development Authority), Gorakhpur, TIMS benefits from proximity to the industrial area while being connected to the city's amenities.
                </p>
                <div className="text-center text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-2">Address:</p>
                  <p>Plot No. BL-02, Sector-7, GIDA</p>
                  <p>Gorakhpur – 273209, Uttar Pradesh, India</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container text-center">
          <h2 className="text-2xl font-serif mb-4">Ready to Begin Your Pharmacy Journey?</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Join TIMS and take the first step towards a rewarding career in pharmaceutical sciences.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link to="/admissions/process">
                Apply Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="tel:+917860021723">Contact Us</a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WhyTims;
