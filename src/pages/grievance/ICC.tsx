import { Shield, Phone, Mail, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const ICC = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Internal Complaints Committee (ICC)</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            TIMS is committed to providing a safe and harassment-free environment for all students, faculty, and staff.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card className="card-shadow mb-8">
              <CardHeader>
                <CardTitle>About ICC</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  The Internal Complaints Committee (ICC) has been constituted at TIMS as per the provisions of the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.
                </p>
                <p>
                  The ICC is responsible for receiving and addressing complaints related to sexual harassment at the workplace, ensuring a safe and dignified environment for all individuals.
                </p>
              </CardContent>
            </Card>

            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              {[
                { icon: Shield, title: "Safe Environment", description: "Commitment to a harassment-free campus" },
                { icon: Users, title: "Fair Process", description: "Impartial investigation of complaints" },
                { icon: Mail, title: "Confidential", description: "Complete confidentiality maintained" },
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
                <CardTitle>Functions of ICC</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  {[
                    "Receiving complaints of sexual harassment at the workplace",
                    "Conducting inquiry into the complaints",
                    "Recommending action to be taken against the perpetrator",
                    "Conducting awareness programs on prevention of sexual harassment",
                    "Ensuring compliance with the Act and Rules",
                    "Preparing annual reports as required under the Act",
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
                <CardTitle>What Constitutes Sexual Harassment?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Sexual harassment includes any one or more of the following unwelcome acts or behavior:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  {[
                    "Physical contact and advances",
                    "Demand or request for sexual favors",
                    "Making sexually colored remarks",
                    "Showing pornography",
                    "Any other unwelcome physical, verbal, or non-verbal conduct of sexual nature",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-destructive mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Phone className="h-6 w-6 text-primary" />
                  File a Complaint
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  If you wish to file a complaint or need assistance, please contact:
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <a href="mailto:timsgida@gmail.com" className="text-primary hover:underline">
                      timsgida@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <a href="tel:+917860021723" className="text-primary hover:underline">
                      +91-7860021723
                    </a>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  All complaints are treated with utmost confidentiality. Complaints can be made in writing or in person to the ICC.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ICC;
