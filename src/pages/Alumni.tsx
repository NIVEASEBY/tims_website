import { Users, Mail, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const Alumni = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Alumni</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            Stay connected with TIMS and be part of our growing alumni network.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-serif mb-4">TIMS Alumni Network</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our alumni are an integral part of the TIMS family. We encourage our graduates to stay connected with their alma mater and contribute to the growth of the institution and current students.
              </p>
            </div>

            <Card className="card-shadow mb-8">
              <CardHeader>
                <CardTitle>Benefits of Being Part of Alumni Network</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  {[
                    "Stay connected with batchmates and faculty",
                    "Networking opportunities with fellow pharmacy professionals",
                    "Opportunity to mentor current students",
                    "Updates on institutional developments and events",
                    "Participate in alumni meets and reunions",
                    "Contribute to the growth of your alma mater",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="card-shadow mb-8">
              <CardHeader>
                <CardTitle>How Alumni Can Contribute</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  {[
                    "Share your professional experiences with current students",
                    "Conduct guest lectures and workshops",
                    "Provide internship and placement opportunities",
                    "Participate in placement drives and campus recruitment",
                    "Support deserving students through mentorship",
                    "Share suggestions for institutional improvement",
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
              <CardContent className="py-10 text-center">
                <h3 className="font-serif font-bold text-xl mb-4">Register as Alumni</h3>
                <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                  If you are a TIMS alumnus, we would love to hear from you. Please reach out to us to register for our alumni network.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <a href="mailto:timsgida@gmail.com">
                      <Mail className="mr-2 h-4 w-4" />
                      Email Us
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href="tel:+917860021723">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Us
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Alumni;
