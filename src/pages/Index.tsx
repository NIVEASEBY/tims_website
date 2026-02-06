import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, FlaskConical, Users, Award, BookOpen, Building, ArrowRight, CheckCircle2, FileText, PhoneCall, Home, Coffee, Trophy, Library, X, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import campusImage from "@/assets/campus-building.png";
import accreditationImg from "@/assets/accreditation.png";
import facultyImg from "@/assets/faculty-teaching.png";
import labImg from "@/assets/modern-lab.png";
import trainingImg from "@/assets/student-training.png";
import pciLogo from "@/assets/pci-logo.png";
import aicteLogo from "@/assets/aicte-logo.png";
import aktuLogo from "@/assets/aktu-logo.png";
import bteLogo from "@/assets/up-govt-logo.png";
import libraryImg from "@/assets/library.png";

const Index = () => {
  const [isAnnounceOpen, setIsAnnounceOpen] = useState(false);
  const [showAnnounceSidebar, setShowAnnounceSidebar] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.75;
      if (window.scrollY > heroHeight) {
        setShowAnnounceSidebar(true);
      } else {
        setShowAnnounceSidebar(false);
        setIsAnnounceOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const animatedElements = document.querySelectorAll(".animate-on-scroll");
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[75vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src={campusImage}
            alt="TIMS Campus"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 md:bg-gradient-to-r md:from-black/90 md:via-black/60 md:to-transparent"></div>
        </div>

        <div className="relative container py-24 md:py-40 text-primary-foreground">
          <div className="max-w-2xl space-y-8 animate-fade-in">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] font-bold text-secondary drop-shadow-md">
                Welcome to
              </p>
              <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight text-white drop-shadow-2xl">
                Tahira Institute of <br />
                <span className="text-accent">Medical Sciences</span>
              </h1>
              <p className="text-lg md:text-2xl opacity-100 text-white max-w-xl leading-relaxed drop-shadow-lg font-medium">
                A premier institution for pharmaceutical education, approved by PCI & AICTE, affiliated to AKTU & BTE, Lucknow.
              </p>
            </div>
            <div className="flex flex-wrap gap-5 pt-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold px-8 py-7 text-lg shadow-xl transition-transform hover:scale-105 active:scale-95">
                <Link to="/admissions/process">
                  APPLY NOW
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/5 border-2 border-white/30 text-white hover:bg-white/20 hover:border-white/60 font-bold px-8 py-7 text-lg backdrop-blur-sm transition-all shadow-xl">
                <Link to="/about">LEARN MORE</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Excellence Section - Stats */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="container relative">
          <div className="text-center mb-16">
            <h2 className="text-white text-3xl md:text-4xl font-serif font-bold tracking-tight mb-4">
              Accreditation & <span className="text-secondary italic font-normal">Recognition</span> – <span className="font-serif">TIMS</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { stat: "8+", label: "Years of Excellence", desc: "Educating healthcare professionals since 2018.", icon: Award },
              { stat: "35+", label: "Eminent Faculty Members", desc: "Experts in pharmacy and allied healthcare.", icon: Users },
              { stat: "75+", label: "Prominent Recruiters", desc: "Recruited by top pharmaceutical and clinical orgs.", icon: Building },
              { stat: "3,000+", label: "Alumni Network", desc: "Strong pharmaceutical community across India.", icon: GraduationCap }
            ].map((item, i) => (
              <Card key={i} className="bg-white border-none shadow-2xl hover:-translate-y-2 transition-transform duration-300">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="h-16 w-16 bg-primary/5 rounded-full flex items-center justify-center mb-6">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <span className="text-4xl font-black text-primary mb-2">{item.stat}</span>
                  <h4 className="font-bold text-lg mb-3 text-primary/80">{item.label}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-24 bg-muted/30 overflow-hidden">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-primary mb-6">Our Academic Programs</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              TIMS offers specialized pharmacy programs focused on clinical excellence and industrial competence, preparing the next generation of healthcare leaders.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {/* B.Pharm Card */}
            <Card className="animate-on-scroll animate-slide-left border-none shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary"></div>
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <GraduationCap className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex flex-col gap-2 scale-90 origin-right">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full border border-primary/20">4 YEARS</span>
                    <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full border border-secondary/20">PCI APPROVED</span>
                  </div>
                </div>
                <CardTitle className="text-3xl md:text-4xl font-serif text-primary mb-2">Bachelor of Pharmacy</CardTitle>
                <CardDescription className="text-lg font-medium text-secondary italic">B.Pharm – Undergraduate Degree</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  A comprehensive professional program designed to furnish students with deep theoretical knowledge and practical laboratory skills.
                </p>
                <div className="bg-primary/5 p-4 rounded-xl space-y-2 border border-primary/10">
                  <p className="text-sm font-bold text-primary flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" /> CAREER OUTCOMES
                  </p>
                  <p className="text-sm text-muted-foreground font-medium">
                    Pharmaceutical Industry, R&D, Regulatory Affairs, Higher Studies
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button asChild className="flex-1 bg-primary hover:bg-primary/90 text-white rounded-xl py-6 font-bold">
                    <Link to="/admissions/process">Apply / Enquire Now</Link>
                  </Button>
                  <Button asChild variant="outline" className="flex-1 border-primary/20 text-primary hover:bg-primary/5 rounded-xl py-6 font-bold">
                    <Link to="/academics/bpharm">Explore Program Details</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* D.Pharm Card */}
            <Card className="animate-on-scroll animate-slide-right border-none shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-2 h-full bg-secondary"></div>
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-14 w-14 rounded-2xl bg-secondary/10 flex items-center justify-center">
                    <FlaskConical className="h-8 w-8 text-secondary" />
                  </div>
                  <div className="flex flex-col gap-2 scale-90 origin-right">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full border border-primary/20">2 YEARS</span>
                    <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full border border-secondary/20">PCI APPROVED</span>
                  </div>
                </div>
                <CardTitle className="text-3xl md:text-4xl font-serif text-primary mb-2">Diploma in Pharmacy</CardTitle>
                <CardDescription className="text-lg font-medium text-secondary italic">D.Pharm – Professional Diploma</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Fast-track professional diploma focusing on community pharmacy, dispensing, and managing pharmaceutical operations.
                </p>
                <div className="bg-secondary/5 p-4 rounded-xl space-y-2 border border-secondary/10">
                  <p className="text-sm font-bold text-secondary flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" /> CAREER OUTCOMES
                  </p>
                  <p className="text-sm text-muted-foreground font-medium">
                    Community Pharmacist, Hospital Pharmacy, Medical Stores
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button asChild className="flex-1 bg-secondary hover:bg-secondary/90 text-white rounded-xl py-6 font-bold">
                    <Link to="/admissions/process">Apply / Enquire Now</Link>
                  </Button>
                  <Button asChild variant="outline" className="flex-1 border-secondary/20 text-secondary hover:bg-secondary/5 rounded-xl py-6 font-bold">
                    <Link to="/academics/dpharm">Explore Program Details</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose TIMS */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-primary mb-6">Why Choose TIMS?</h2>
            <p className="text-lg text-muted-foreground">
              We offer a unique blend of academic heritage and modern scientific innovation, ensuring our students are prepared for the evolving healthcare landscape.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "PCI & AICTE Approved",
                description: "Fully accredited by regulatory bodies with high-tier certifications.",
                proof: "Accredited infrastructure as per PCI norms.",
                img: accreditationImg,
                color: "primary"
              },
              {
                icon: Users,
                title: "Experienced Faculty",
                description: "Mentors with extensive academic honors and industry backgrounds.",
                proof: "Faculty with PHD and significant industrial experience.",
                img: facultyImg,
                color: "secondary"
              },
              {
                icon: Building,
                title: "Modern Infrastructure",
                description: "High-end pharmaceutical labs equipped for precision research.",
                proof: "Modern instrumentation and smart classrooms.",
                img: labImg,
                color: "primary"
              },
              {
                icon: BookOpen,
                title: "Industry-Ready Curriculum",
                description: "Dynamic syllabus focused on practical pharmaceutical training.",
                proof: "Regular industry workshops and hands-on clinical training.",
                img: trainingImg,
                color: "secondary"
              },
            ].map((item, index) => (
              <Card key={index} className="group border-none shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden bg-muted/5 flex flex-col">
                <div className="relative h-48 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className={`absolute top-4 left-4 h-12 w-12 rounded-xl bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center`}>
                    <item.icon className={`h-6 w-6 text-${item.color}`} />
                  </div>
                </div>
                <CardContent className="pt-6 flex-grow flex flex-col">
                  <h3 className="font-bold text-xl mb-3 text-primary">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{item.description}</p>
                  <div className="mt-auto pt-4 border-t border-primary/5">
                    <p className={`text-[10px] font-extrabold uppercase tracking-widest text-${item.color}`}>Proof of Excellence</p>
                    <p className="text-xs font-semibold text-primary/70">{item.proof}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-20 flex flex-wrap justify-center gap-6 animate-on-scroll animate-slide-bottom">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-8 text-lg font-bold shadow-2xl hover:-translate-y-1 transition-all">
              <Link to="/admissions/prospectus" className="flex items-center gap-3">
                <FileText className="h-6 w-6" />
                Download Prospectus
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary/5 rounded-full px-10 py-8 text-lg font-bold shadow-xl hover:-translate-y-1 transition-all">
              <Link to="/contact" className="flex items-center gap-3">
                <PhoneCall className="h-6 w-6" />
                Talk to Admissions
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Approvals Banner */}
      <section className="bg-primary py-24">
        <div className="container">
          <div className="text-center text-primary-foreground">
            <h3 className="text-3xl md:text-5xl font-serif mb-16 opacity-90 uppercase tracking-[0.2em]">Approvals & Affiliations</h3>
            <div className="flex flex-wrap justify-center gap-16 md:gap-24 lg:gap-32">
              {[
                { label: "PCI", sub: "Pharmacy Council of India", logo: pciLogo },
                { label: "AICTE", sub: "Approved Institution", logo: aicteLogo },
                { label: "AKTU", sub: "Technical University", logo: aktuLogo },
                { label: "BTE", sub: "Board of Technical Education", logo: bteLogo }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center group max-w-[200px]">
                  <div className="h-32 w-32 md:h-40 md:w-40 bg-white rounded-full p-6 mb-6 shadow-2xl flex items-center justify-center transition-all group-hover:scale-110 group-hover:rotate-6 duration-500">
                    <img src={item.logo} alt={item.label} className="max-h-full max-w-full object-contain" />
                  </div>
                  <span className="text-2xl md:text-3xl font-black mb-2 text-white">{item.label}</span>
                  <span className="text-xs md:text-sm font-bold tracking-widest opacity-70 text-center leading-relaxed">{item.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Facilities Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-serif text-primary mb-6">Our World-Class Facilities</h2>
              <p className="text-lg text-muted-foreground">
                We provide an ecosystem designed for high-performance learning, research, and holistic development.
              </p>
            </div>
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/5 rounded-full px-8 py-6 font-bold">
              <Link to="/campus/facilities">View All Facilities</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Digital Library",
                desc: "Access to thousands of journals, e-books, and research papers with high-speed internet.",
                icon: Library,
                img: libraryImg
              },
              {
                title: "Student Hostel",
                desc: "Secure, clean, and comfortable residential blocks with dedicated study areas and mess.",
                icon: Home,
                img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Modern Cafeteria",
                desc: "Hygienic and vibrant dining space offering nutritious meals and quick refreshments.",
                icon: Coffee,
                img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Sports Complex",
                desc: "Extensive playgrounds for outdoor sports and high-end indoor game facilities.",
                icon: Trophy,
                img: "https://images.unsplash.com/photo-1577416412292-747c6607f055?auto=format&fit=crop&q=80&w=800"
              }
            ].map((facility, i) => (
              <Card key={i} className="group border-none shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <img src={facility.img} alt={facility.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white z-20">
                    <facility.icon className="h-6 w-6 text-secondary" />
                    <h3 className="font-bold text-2xl drop-shadow-lg">{facility.title}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground leading-relaxed">{facility.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements Sidebar */}
      {showAnnounceSidebar && (
        <div className={`fixed right-0 top-1/2 -translate-y-1/2 z-50 announcement-sidebar ${!isAnnounceOpen ? 'translate-x-[calc(100%-48px)]' : 'translate-x-0'}`}>
          <div className="flex">
            {/* Vertical Toggle Tab */}
            <button
              onClick={() => setIsAnnounceOpen(!isAnnounceOpen)}
              className="bg-secondary text-white py-8 px-3 rounded-l-2xl shadow-[-10px_0_30px_rgba(0,0,0,0.2)] flex items-center justify-center hover:bg-secondary/90 transition-colors"
            >
              <div className="flex flex-col items-center gap-4">
                {isAnnounceOpen ? <X className="h-6 w-6" /> : <Bell className="h-6 w-6 animate-bounce" />}
                <span className="[writing-mode:vertical-lr] font-bold tracking-[0.2em] uppercase text-sm">
                  Announcements
                </span>
              </div>
            </button>

            {/* Announcement Content Box */}
            <div className="w-[320px] md:w-[400px] h-[550px] bg-white shadow-2xl overflow-hidden border-y border-l border-primary/10">
              <div className="bg-primary text-white p-5 flex justify-between items-center bg-gradient-to-r from-primary to-primary/80">
                <div className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-secondary" />
                  <h3 className="font-bold text-lg tracking-wide uppercase">Notice Board</h3>
                </div>
                <div className="flex gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></div>
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                </div>
              </div>

              <div className="h-full bg-slate-50 relative group">
                <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-slate-50 to-transparent z-10"></div>
                <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-slate-50 to-transparent z-10"></div>

                <div className="p-6 animate-marquee-vertical space-y-8">
                  {[
                    { tag: "NEW", title: "Industrial Visit Scheduled", date: "April 15, 2025", desc: "An industrial visit to leading pharmaceutical units is scheduled for B.Pharm final year students." },
                    { tag: "NOTICE", title: "Fee Submission Deadline", date: "May 30, 2025", desc: "The last date for semester fee submission is strictly fixed for May 30th. Avoid late fines." },
                    { tag: "ACADEMIC", title: "Web Development Training", date: "June 12, 2025", desc: "Special training session for digital pharmacology and healthcare tech started." },
                    { tag: "ADMISSION", title: "Scholarship Test 2025", date: "March 20, 2025", desc: "TIMS-SAT (Scholarship Aptitude Test) registrations are now open for new batches." },
                    { tag: "EVENT", title: "National Pharmacy Week", date: "Nov 18, 2025", desc: "Celebrating progress and innovation in medical sciences with guest speakers." },
                    // Duplicate for continuous scroll
                    { tag: "NEW", title: "Industrial Visit Scheduled", date: "April 15, 2025", desc: "An industrial visit to leading pharmaceutical units is scheduled for B.Pharm final year students." },
                    { tag: "NOTICE", title: "Fee Submission Deadline", date: "May 30, 2025", desc: "The last date for semester fee submission is strictly fixed for May 30th. Avoid late fines." },
                  ].map((note, i) => (
                    <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border-l-4 border-secondary hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-black ${note.tag === 'NEW' ? 'bg-red-100 text-red-600' : 'bg-secondary/10 text-secondary'}`}>
                          {note.tag}
                        </span>
                        <span className="text-[10px] font-bold text-muted-foreground">{note.date}</span>
                      </div>
                      <h4 className="font-bold text-primary mb-2 line-clamp-1">{note.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{note.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top Recruiters Section */}
      <section className="py-24 bg-white border-t overflow-hidden">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-primary mb-6 tracking-tight">Top Recruiters</h2>
            <p className="text-lg text-muted-foreground">Our graduates are placed in leading global pharmaceutical and healthcare corporations.</p>
          </div>

          <div className="relative group py-10">
            <div className="flex animate-marquee-horizontal gap-12 md:gap-24 items-center">
              {[
                { name: "Cipla", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Cipla_logo.svg/1200px-Cipla_logo.svg.png" },
                { name: "Sun Pharma", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8b/Sun_Pharmaceutical_logo.svg/1200px-Sun_Pharmaceutical_logo.svg.png" },
                { name: "Apollo Pharmacy", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/4/43/Apollo_Hospitals_Logo.svg/1200px-Apollo_Hospitals_Logo.svg.png" },
                { name: "Lupin", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/05/Lupin_Limited_logo.svg/1200px-Lupin_Limited_logo.svg.png" },
                { name: "Dr Reddy's", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Dr._Reddy%27s_Laboratories_logo.svg/1200px-Dr._Reddy%27s_Laboratories_logo.svg.png" },
                { name: "Pfizer", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Pfizer_%282021%29.svg/1200px-Pfizer_%282021%29.svg.png" },
                { name: "Abbott", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Abbott_Laboratories_logo.svg/1200px-Abbott_Laboratories_logo.svg.png" },
                { name: "Alkem", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d7/Alkem_Laboratories_logo.svg/1200px-Alkem_Laboratories_logo.svg.png" },
                { name: "GSK", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/GSK_logo_2022.svg/1200px-GSK_logo_2022.svg.png" }
              ].map((item, i) => (
                <div key={i} className="flex-shrink-0 flex flex-col items-center gap-4">
                  <div className="h-20 w-44 bg-white rounded-xl p-5 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-500 opacity-60 group-hover:opacity-100 border border-primary/5 hover:border-primary/20 hover:shadow-xl">
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          const span = document.createElement('span');
                          span.innerText = item.name;
                          span.className = "text-xl font-serif font-black text-primary/40 group-hover:text-primary tracking-tighter";
                          parent.appendChild(span);
                        }
                      }}
                    />
                  </div>
                </div>
              ))}
              {/* Duplicate for seamless scroll */}
              {[
                { name: "Cipla", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Cipla_logo.svg/1200px-Cipla_logo.svg.png" },
                { name: "Sun Pharma", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8b/Sun_Pharmaceutical_logo.svg/1200px-Sun_Pharmaceutical_logo.svg.png" },
                { name: "Apollo Pharmacy", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/4/43/Apollo_Hospitals_Logo.svg/1200px-Apollo_Hospitals_Logo.svg.png" },
                { name: "Lupin", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/05/Lupin_Limited_logo.svg/1200px-Lupin_Limited_logo.svg.png" },
                { name: "Dr Reddy's", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Dr._Reddy%27s_Laboratories_logo.svg/1200px-Dr._Reddy%27s_Laboratories_logo.svg.png" },
                { name: "Pfizer", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Pfizer_%282021%29.svg/1200px-Pfizer_%282021%29.svg.png" },
                { name: "Abbott", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Abbott_Laboratories_logo.svg/1200px-Abbott_Laboratories_logo.svg.png" },
                { name: "Alkem", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d7/Alkem_Laboratories_logo.svg/1200px-Alkem_Laboratories_logo.svg.png" },
                { name: "GSK", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/GSK_logo_2022.svg/1200px-GSK_logo_2022.svg.png" }
              ].map((item, i) => (
                <div key={`dup-${i}`} className="flex-shrink-0 flex flex-col items-center gap-4">
                  <div className="h-20 w-44 bg-white rounded-xl p-5 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-500 opacity-60 group-hover:opacity-100 border border-primary/5 hover:border-primary/20 hover:shadow-xl">
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          const span = document.createElement('span');
                          span.innerText = item.name;
                          span.className = "text-xl font-serif font-black text-primary/40 group-hover:text-primary tracking-tighter";
                          parent.appendChild(span);
                        }
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-muted/30">
        <div className="container">
          <Card className="max-w-4xl mx-auto border-none shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="bg-primary p-12 text-white flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-serif mb-6">Ready to Start?</h2>
                <p className="opacity-90 leading-relaxed mb-8">
                  Join a community dedicated to excellence in medicine. Our admissions team is ready to help you navigate your journey.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary" />
                    <span className="font-medium">Easy Online Application</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary" />
                    <span className="font-medium">Merit-Based Scholarships</span>
                  </div>
                </div>
              </div>
              <CardContent className="p-12 flex flex-col justify-center items-center text-center">
                <p className="text-muted-foreground mb-8 text-lg">
                  Join TIMS and take the first step towards a rewarding career in pharmaceutical sciences.
                </p>
                <div className="flex flex-col gap-4 w-full">
                  <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-white py-8 text-xl font-bold rounded-2xl">
                    <Link to="/admissions/process">Start Application</Link>
                  </Button>
                  <Button asChild variant="ghost" className="text-primary font-bold">
                    <a href="tel:+917860021723">Call: +91-7860021723</a>
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
