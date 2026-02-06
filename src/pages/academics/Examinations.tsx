import { FileText, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

const Examinations = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Examination & Results</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            Information about examinations, assessment patterns, and results.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card className="card-shadow">
                <CardHeader className="bg-primary/5">
                  <CardTitle className="text-lg">B.Pharm Examinations</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <p className="text-muted-foreground text-sm">
                    B.Pharm examinations are conducted by Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                      Semester-wise examination pattern
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                      Theory and practical examinations
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                      Internal assessment component
                    </li>
                  </ul>
                  <Button asChild variant="outline" className="w-full mt-4" size="sm">
                    <a href="https://aktu.ac.in" target="_blank" rel="noopener noreferrer">
                      Visit AKTU Website
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="card-shadow">
                <CardHeader className="bg-secondary/5">
                  <CardTitle className="text-lg">D.Pharm Examinations</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <p className="text-muted-foreground text-sm">
                    D.Pharm examinations are conducted by the Board of Technical Education (BTE), Lucknow.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-2 shrink-0"></span>
                      Annual examination pattern
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-2 shrink-0"></span>
                      Theory and practical examinations
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-2 shrink-0"></span>
                      Internal assessment as per BTE norms
                    </li>
                  </ul>
                  <Button asChild variant="outline" className="w-full mt-4" size="sm">
                    <a href="https://bteup.ac.in" target="_blank" rel="noopener noreferrer">
                      Visit BTE Website
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card className="card-shadow mb-8">
              <CardHeader>
                <CardTitle>Internal Assessment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Internal assessment is conducted as per the guidelines of affiliating university/board:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  {[
                    "Class tests and sessional examinations",
                    "Practical record and viva-voce",
                    "Assignments and project work",
                    "Attendance and participation",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="card-shadow mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <FileText className="h-6 w-6 text-primary" />
                  Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Examination results are declared by the respective affiliating bodies:
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="font-medium mb-2">B.Pharm Results</p>
                    <p className="text-sm text-muted-foreground mb-3">
                      Available on AKTU website
                    </p>
                    <Button asChild variant="outline" size="sm">
                      <a href="https://aktu.ac.in/results.html" target="_blank" rel="noopener noreferrer">
                        Check Results
                        <ExternalLink className="ml-2 h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="font-medium mb-2">D.Pharm Results</p>
                    <p className="text-sm text-muted-foreground mb-3">
                      Available on BTE website
                    </p>
                    <Button asChild variant="outline" size="sm">
                      <a href="https://bteup.ac.in" target="_blank" rel="noopener noreferrer">
                        Check Results
                        <ExternalLink className="ml-2 h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-shadow bg-muted/50">
              <CardContent className="py-6">
                <p className="text-sm text-muted-foreground text-center">
                  For any examination-related queries, please contact the Examination Cell at the institute or refer to the official websites of AKTU/BTE.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Examinations;
