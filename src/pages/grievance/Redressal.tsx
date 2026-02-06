import { Shield, Phone, Mail, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const GrievanceRedressal = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Grievance Redressal Cell</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            We are committed to addressing and resolving grievances of students, faculty, and staff promptly and fairly.
          </p>
        </div>
      </section>

      {/* About GRC */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="text-center border-none shadow-none bg-muted/50">
                <CardContent className="pt-6">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Fair Resolution</h3>
                  <p className="text-sm text-muted-foreground">Impartial handling of all grievances</p>
                </CardContent>
              </Card>
              <Card className="text-center border-none shadow-none bg-muted/50">
                <CardContent className="pt-6">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <FileText className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Proper Process</h3>
                  <p className="text-sm text-muted-foreground">Structured grievance handling mechanism</p>
                </CardContent>
              </Card>
              <Card className="text-center border-none shadow-none bg-muted/50">
                <CardContent className="pt-6">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Confidential</h3>
                  <p className="text-sm text-muted-foreground">Privacy of complainants protected</p>
                </CardContent>
              </Card>
            </div>

            <Card className="card-shadow mb-8">
              <CardHeader>
                <CardTitle>About Grievance Redressal Cell</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  The Grievance Redressal Cell at TIMS has been established to address grievances of students, faculty, and staff members in a fair, transparent, and timely manner. The cell aims to provide a platform for stakeholders to voice their concerns and seek resolution.
                </p>
                <p>
                  The committee investigates all complaints impartially and takes appropriate action as per the institutional policies and regulatory guidelines.
                </p>
              </CardContent>
            </Card>

            <Card className="card-shadow mb-8">
              <CardHeader>
                <CardTitle>Types of Grievances Addressed</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid sm:grid-cols-2 gap-3 text-muted-foreground">
                  {[
                    "Academic issues and examination-related matters",
                    "Issues related to teaching and learning",
                    "Administrative and service-related matters",
                    "Facilities and infrastructure concerns",
                    "Harassment or discrimination complaints",
                    "Any other genuine grievances",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="card-shadow">
              <CardHeader>
                <CardTitle>How to Submit a Grievance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Grievances can be submitted through the following modes:
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="font-medium text-foreground min-w-[100px]">In Person:</span>
                    <span>Submit written complaint to the Grievance Redressal Cell office</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-medium text-foreground min-w-[100px]">Email:</span>
                    <a href="mailto:timsgida@gmail.com" className="text-primary hover:underline">
                      timsgida@gmail.com
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-medium text-foreground min-w-[100px]">Phone:</span>
                    <a href="tel:+917860021723" className="text-primary hover:underline">
                      +91-7860021723
                    </a>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GrievanceRedressal;
