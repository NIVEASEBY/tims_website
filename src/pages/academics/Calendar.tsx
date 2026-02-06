import { Calendar, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

const AcademicCalendar = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Academic Calendar</h1>
          <p className="text-lg opacity-90 max-w-2xl">
            View the academic schedule and important dates for the current session.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <Card className="card-shadow mb-8">
              <CardContent className="py-12 text-center">
                <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Calendar className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-2xl font-serif mb-4">Academic Calendar 2024-25</h2>
                <p className="text-muted-foreground max-w-md mx-auto mb-6">
                  The academic calendar contains important dates including commencement of classes, examination schedules, holidays, and other academic events.
                </p>
                <Button size="lg" disabled className="gap-2">
                  <Download className="h-5 w-5" />
                  Download Calendar (PDF)
                </Button>
                <p className="text-sm text-muted-foreground mt-4">
                  Calendar will be available for download soon.
                </p>
              </CardContent>
            </Card>

            <Card className="card-shadow">
              <CardHeader>
                <CardTitle>Key Academic Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-muted-foreground">
                  <div className="flex items-start gap-4 p-3 bg-muted/50 rounded-lg">
                    <Calendar className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Session Commencement</p>
                      <p className="text-sm">As per university schedule</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-3 bg-muted/50 rounded-lg">
                    <Calendar className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Internal Assessments</p>
                      <p className="text-sm">As per academic schedule</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-3 bg-muted/50 rounded-lg">
                    <Calendar className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">University Examinations</p>
                      <p className="text-sm">As per AKTU/BTE schedule</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-3 bg-muted/50 rounded-lg">
                    <Calendar className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Vacation Periods</p>
                      <p className="text-sm">As per institutional calendar</p>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-6 italic">
                  Note: Dates are subject to change as per university/regulatory notifications. Students are advised to check notice board regularly for updates.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AcademicCalendar;
