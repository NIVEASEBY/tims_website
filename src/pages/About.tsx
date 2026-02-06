import { Award, Target, Eye, Users, Building } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import campusImage from "@/assets/campus-building.png";

const About = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">About Us</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            Learn about Tahira Institute of Medical Sciences and our commitment to pharmaceutical education.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif">Welcome to TIMS</h2>
              <p className="text-muted-foreground leading-relaxed">
                Tahira Institute of Medical Sciences (TIMS), located in GIDA, Gorakhpur, is a distinguished institution dedicated to providing quality education in pharmaceutical sciences. Established with the vision of nurturing future pharmacists, TIMS offers a conducive learning environment that blends theoretical knowledge with practical training.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The institute is approved by the Pharmacy Council of India (PCI) and AICTE, and is affiliated to Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow for B.Pharm, and the Board of Technical Education (BTE), Lucknow for D.Pharm programs.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                At TIMS, we are committed to developing competent pharmacy professionals who can contribute effectively to the healthcare sector. Our focus is on holistic development of students through quality education, practical training, and exposure to the latest developments in pharmaceutical sciences.
              </p>
            </div>
            <div className="relative">
              <img
                src={campusImage}
                alt="TIMS Campus Building"
                className="rounded-lg shadow-lg w-full"
              />
              <div className="absolute -bottom-4 -left-4 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg shadow-lg">
                <p className="font-bold text-lg">Est. in GIDA, Gorakhpur</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 section-gradient">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="card-shadow border-t-4 border-t-primary">
              <CardContent className="pt-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <Eye className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-serif">Our Vision</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  To be a center of excellence in pharmaceutical education, producing competent professionals who contribute to the advancement of healthcare and pharmaceutical sciences while upholding the highest ethical standards.
                </p>
              </CardContent>
            </Card>

            <Card className="card-shadow border-t-4 border-t-secondary">
              <CardContent className="pt-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-14 w-14 rounded-full bg-secondary/10 flex items-center justify-center">
                    <Target className="h-7 w-7 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-serif">Our Mission</h3>
                </div>
                <ul className="text-muted-foreground space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-2"></span>
                    To provide quality pharmaceutical education through experienced faculty
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-2"></span>
                    To foster a learning environment that encourages innovation and research
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-2"></span>
                    To develop industry-ready professionals through practical training
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-2"></span>
                    To instill ethical values and professional responsibility in students
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-serif text-center mb-12">Our Strengths</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: "Approved Institution",
                description: "Recognized by PCI and AICTE for quality education standards.",
              },
              {
                icon: Users,
                title: "Expert Faculty",
                description: "Experienced and qualified teaching professionals.",
              },
              {
                icon: Building,
                title: "Modern Facilities",
                description: "Well-equipped laboratories and learning resources.",
              },
              {
                icon: Target,
                title: "Focused Approach",
                description: "Dedicated to student success and professional development.",
              },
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
        </div>
      </section>

      {/* Location */}
      <section className="py-16 section-gradient">
        <div className="container">
          <Card className="max-w-3xl mx-auto card-shadow">
            <CardContent className="py-8">
              <h3 className="text-2xl font-serif text-center mb-6">Our Location</h3>
              <div className="text-center text-muted-foreground">
                <p className="text-lg font-medium text-foreground mb-2">
                  Tahira Institute of Medical Sciences (TIMS)
                </p>
                <p>Plot No. BL-02, Sector-7, GIDA</p>
                <p>Gorakhpur – 273209</p>
                <p>Uttar Pradesh, India</p>
                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  <a
                    href="tel:+917860021723"
                    className="text-primary hover:underline"
                  >
                    +91-7860021723
                  </a>
                  <span className="text-border">|</span>
                  <a
                    href="tel:+917607764379"
                    className="text-primary hover:underline"
                  >
                    +91-7607764379
                  </a>
                  <span className="text-border">|</span>
                  <a
                    href="mailto:timsgida@gmail.com"
                    className="text-primary hover:underline"
                  >
                    timsgida@gmail.com
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default About;
