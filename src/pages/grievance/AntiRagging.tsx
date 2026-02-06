import { ShieldAlert, Phone, AlertTriangle, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Layout from "@/components/layout/Layout";

const AntiRagging = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Anti-Ragging Committee</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            TIMS maintains zero tolerance towards ragging in any form and has a dedicated committee to prevent and address ragging incidents.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Alert className="mb-8 border-destructive/50 bg-destructive/5">
              <ShieldAlert className="h-5 w-5 text-destructive" />
              <AlertDescription className="text-foreground">
                <strong>Zero Tolerance Policy:</strong> TIMS maintains strict zero tolerance towards ragging. Any form of ragging is a punishable offense as per UGC Regulations and Hon'ble Supreme Court directives.
              </AlertDescription>
            </Alert>

            <Card className="card-shadow mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <AlertTriangle className="h-6 w-6 text-accent" />
                  What Constitutes Ragging?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  As per UGC Regulations, ragging includes any disorderly conduct, whether by words spoken or written, or by an act, which has the effect of:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  {[
                    "Teasing, treating or handling with rudeness any student",
                    "Indulging in rowdy or undisciplined activities",
                    "Asking students to do any act which causes shame, torment, or embarrassment",
                    "Any act by a senior student upon any fresher or junior student",
                    "Physical or psychological harm to any student",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-destructive mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="card-shadow mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-secondary" />
                  Measures Taken by TIMS
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  {[
                    "Constitution of Anti-Ragging Committee as per UGC norms",
                    "Orientation programs for freshers and seniors",
                    "Regular monitoring and surveillance in campus",
                    "Display of anti-ragging posters and helpline numbers",
                    "Undertaking from students and parents regarding ragging",
                    "Prompt action on any reported incidents",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="card-shadow mb-8 bg-destructive/5">
              <CardHeader>
                <CardTitle>Penalties for Ragging</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Students found guilty of ragging may face the following penalties:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  {[
                    "Suspension from attending classes and academic privileges",
                    "Withholding/withdrawing scholarships and other benefits",
                    "Debarring from appearing in examinations",
                    "Withholding results",
                    "Suspension or expulsion from hostel",
                    "Rustication from the institution for period of 1 to 4 semesters",
                    "Expulsion from the institution and consequent debarment from other institutions",
                    "FIR with the police",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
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
                  Report Ragging
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  If you witness or are a victim of ragging, report immediately:
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-medium mb-1">TIMS Anti-Ragging Cell</p>
                    <a href="tel:+917860021723" className="text-primary hover:underline">
                      +91-7860021723
                    </a>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-medium mb-1">National Anti-Ragging Helpline</p>
                    <a href="tel:18001805522" className="text-primary hover:underline">
                      1800-180-5522
                    </a>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  All complaints will be treated confidentially and investigated promptly.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AntiRagging;
