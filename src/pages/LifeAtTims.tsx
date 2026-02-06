import { Users, BookOpen, FlaskConical, Calendar, Music, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const LifeAtTims = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Life at TIMS</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            Experience a vibrant campus life that balances academic rigor with holistic development.
          </p>
        </div>
      </section>

      {/* Campus Life */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-serif mb-4">A Day in the Life of a TIMS Student</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                At TIMS, we believe in the holistic development of students. Life at TIMS goes beyond classrooms and laboratories, offering opportunities for personal growth and skill development.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {[
                {
                  icon: BookOpen,
                  title: "Academic Learning",
                  description: "Engaging lectures and interactive classroom sessions with experienced faculty.",
                },
                {
                  icon: FlaskConical,
                  title: "Practical Training",
                  description: "Hands-on experience in well-equipped pharmaceutical laboratories.",
                },
                {
                  icon: Users,
                  title: "Peer Learning",
                  description: "Collaborative learning environment with fellow students.",
                },
                {
                  icon: Calendar,
                  title: "Academic Events",
                  description: "Seminars, workshops, and guest lectures by industry experts.",
                },
                {
                  icon: Music,
                  title: "Cultural Activities",
                  description: "Participation in cultural programs and extracurricular activities.",
                },
                {
                  icon: Award,
                  title: "Skill Development",
                  description: "Programs focused on soft skills and professional development.",
                },
              ].map((item, index) => (
                <Card key={index} className="text-center border-none shadow-none bg-muted/50">
                  <CardContent className="pt-6">
                    <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <item.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="card-shadow mb-8">
              <CardContent className="py-8">
                <h3 className="text-xl font-serif mb-4">Campus Facilities</h3>
                <ul className="grid sm:grid-cols-2 gap-3 text-muted-foreground">
                  {[
                    "Spacious & Well-ventilated Classrooms",
                    "Modern Pharmaceutical Laboratories",
                    "Library with Reference Books & Journals",
                    "Computer Lab with Internet Access",
                    "Seminar Hall for Events",
                    "Clean Drinking Water Facility",
                    "First Aid & Medical Room",
                    "Green & Clean Campus Environment",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="card-shadow mb-8">
              <CardContent className="py-8">
                <h3 className="text-xl font-serif mb-4">Student Activities</h3>
                <ul className="space-y-3 text-muted-foreground">
                  {[
                    "World Pharmacist Day celebrations",
                    "Health awareness camps and NSS activities",
                    "Industrial visits to pharmaceutical companies",
                    "Guest lectures by industry professionals",
                    "Workshops on latest pharmaceutical developments",
                    "Orientation programs for freshers",
                    "Annual day and cultural events",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="card-shadow bg-secondary/10">
              <CardContent className="py-8 text-center">
                <h3 className="font-serif font-bold text-xl mb-4">Join the TIMS Family</h3>
                <p className="text-muted-foreground max-w-lg mx-auto">
                  Experience the perfect blend of academic excellence and campus life. At TIMS, we prepare you not just for exams, but for life.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default LifeAtTims;
