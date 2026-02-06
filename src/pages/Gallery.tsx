import { Building, FlaskConical, Camera, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";

const GalleryPage = ({ type }: { type: "infrastructure" | "laboratories" | "events" }) => {
  const titles = {
    infrastructure: "Infrastructure",
    laboratories: "Laboratories",
    events: "Events",
  };

  const descriptions = {
    infrastructure: "Explore our modern campus facilities and infrastructure.",
    laboratories: "State-of-the-art laboratories for practical training.",
    events: "Glimpses of academic and cultural events at TIMS.",
  };

  const icons = {
    infrastructure: Building,
    laboratories: FlaskConical,
    events: Calendar,
  };

  const Icon = icons[type];

  return (
    <Layout>
      {/* Page Header */}
      <section className="hero-gradient py-16 text-primary-foreground">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Gallery - {titles[type]}</h1>
          <p className="text-lg opacity-90 max-w-2xl">{descriptions[type]}</p>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {/* Gallery Navigation */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {[
                { key: "infrastructure", label: "Infrastructure", path: "/gallery/infrastructure" },
                { key: "laboratories", label: "Laboratories", path: "/gallery/laboratories" },
                { key: "events", label: "Events", path: "/gallery/events" },
              ].map((item) => (
                <Link
                  key={item.key}
                  to={item.path}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                    type === item.key
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Placeholder Content */}
            <Card className="card-shadow">
              <CardContent className="py-16 text-center">
                <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
                  <Icon className="h-10 w-10 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-serif mb-4">{titles[type]} Gallery</h2>
                <p className="text-muted-foreground max-w-md mx-auto mb-6">
                  {type === "infrastructure" &&
                    "Photos of our campus building, classrooms, library, and other facilities will be displayed here."}
                  {type === "laboratories" &&
                    "Images of our well-equipped pharmaceutical laboratories including Pharmaceutics, Chemistry, Pharmacology, and Pharmacognosy labs."}
                  {type === "events" &&
                    "Highlights from our academic events, cultural programs, workshops, and other campus activities."}
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Camera className="h-4 w-4" />
                  <span>Gallery images coming soon</span>
                </div>
              </CardContent>
            </Card>

            {type === "infrastructure" && (
              <div className="mt-8">
                <h3 className="text-xl font-serif mb-4">Our Facilities Include:</h3>
                <ul className="grid sm:grid-cols-2 gap-3 text-muted-foreground">
                  {[
                    "Spacious Classrooms",
                    "Well-equipped Laboratories",
                    "Library & Reading Room",
                    "Computer Lab",
                    "Seminar Hall",
                    "Administrative Block",
                    "Green Campus",
                    "Parking Facilities",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {type === "laboratories" && (
              <div className="mt-8">
                <h3 className="text-xl font-serif mb-4">Our Laboratories:</h3>
                <ul className="grid sm:grid-cols-2 gap-3 text-muted-foreground">
                  {[
                    "Pharmaceutics Laboratory",
                    "Pharmaceutical Chemistry Lab",
                    "Pharmacology Laboratory",
                    "Pharmacognosy Laboratory",
                    "Pharmaceutical Analysis Lab",
                    "Machine Room",
                    "Computer Laboratory",
                    "Central Instrumentation Lab",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export const GalleryInfrastructure = () => <GalleryPage type="infrastructure" />;
export const GalleryLaboratories = () => <GalleryPage type="laboratories" />;
export const GalleryEvents = () => <GalleryPage type="events" />;
