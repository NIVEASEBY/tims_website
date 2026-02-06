import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import timsLogo from "@/assets/tims-logo.jpg";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: "Home", path: "/" },
    {
      name: "About Us",
      children: [
        { name: "About TIMS", path: "/about" },
        { name: "Why TIMS", path: "/why-tims" },
        { name: "Our Faculty", path: "/faculty" },
      ],
    },
    {
      name: "Academics",
      children: [
        { name: "B.Pharm", path: "/academics/bpharm" },
        { name: "D.Pharm", path: "/academics/dpharm" },
        { name: "Academic Calendar", path: "/academics/calendar" },
        { name: "Examination & Results", path: "/academics/examinations" },
      ],
    },
    {
      name: "Admissions",
      children: [
        { name: "Admission Process", path: "/admissions/process" },
        { name: "Eligibility Criteria", path: "/admissions/eligibility" },
        { name: "Fee Structure", path: "/admissions/fees" },
        { name: "Prospectus", path: "/admissions/prospectus" },
      ],
    },
    {
      name: "Campus Life",
      children: [
        { name: "Life at TIMS", path: "/life-at-tims" },
        {
          name: "Gallery",
          children: [
            { name: "Infrastructure", path: "/gallery/infrastructure" },
            { name: "Laboratories", path: "/gallery/laboratories" },
            { name: "Events", path: "/gallery/events" },
          ],
        },
        {
          name: "Grievance",
          children: [
            { name: "Grievance Redressal Cell", path: "/grievance/redressal" },
            { name: "Anti-Ragging Committee", path: "/grievance/anti-ragging" },
            { name: "Internal Complaints Committee", path: "/grievance/icc" },
          ],
        },
      ],
    },
    {
      name: "Outreach",
      children: [
        { name: "Placement", path: "/placement" },
        { name: "Alumni", path: "/alumni" },
      ],
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-300/80 backdrop-blur-md border-b border-primary/5 py-4 px-4 md:px-8">
      {/* Main header - Pill Shaped */}
      <div className="bg-white/95 backdrop-blur-md border border-primary/10 shadow-xl rounded-full max-w-[98%] mx-auto overflow-hidden">
        <div className="flex items-center justify-between py-3 pl-3 pr-8">
          <Link to="/" className="flex items-center gap-4 group">
            <img src={timsLogo} alt="Tahira Institute of Medical Sciences" className="h-20 w-20 rounded-full object-cover border-4 border-primary/10 shadow-md transition-transform group-hover:scale-105" />
            <div className="hidden xl:block">
              <h1 className="text-xl font-bold leading-tight text-primary font-serif">
                Tahira Institute of Medical Sciences (TIMS)
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <DropdownMenu key={link.name}>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-foreground hover:text-primary hover:bg-muted font-medium rounded-full">
                      {link.name}
                      <ChevronDown className="ml-1 h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56 p-2 rounded-xl border-primary/10 shadow-xl">
                    {link.children.map((child) => (
                      <div key={child.name}>
                        {child.children ? (
                          <div className="px-2 py-1.5">
                            <p className="text-xs font-bold text-primary/60 uppercase tracking-wider mb-1 px-2">{child.name}</p>
                            {child.children.map((subChild) => (
                              <DropdownMenuItem key={subChild.path} asChild className="rounded-lg">
                                <Link to={subChild.path} className="w-full cursor-pointer py-2">
                                  {subChild.name}
                                </Link>
                              </DropdownMenuItem>
                            ))}
                          </div>
                        ) : (
                          <DropdownMenuItem key={child.path} asChild className="rounded-lg">
                            <Link to={child.path} className="w-full cursor-pointer py-2">
                              {child.name}
                            </Link>
                          </DropdownMenuItem>
                        )}
                      </div>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  key={link.path}
                  variant="ghost"
                  size="sm"
                  asChild
                  className={`text-foreground hover:text-primary hover:bg-muted font-medium rounded-full ${isActive(link.path) ? "bg-muted text-primary" : ""
                    }`}
                >
                  <Link to={link.path}>{link.name}</Link>
                </Button>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            {/* Desktop Action Button */}
            <Button
              asChild
              className="hidden lg:flex bg-primary hover:bg-primary/90 text-white rounded-full px-6 shadow-md transition-all hover:shadow-lg active:scale-95"
            >
              <Link to="/contact">Contact Us</Link>
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden rounded-full h-10 w-10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden border-t bg-card pb-6 animate-fade-in max-h-[80vh] overflow-y-auto">
            <div className="container space-y-2 pt-4 px-6">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.name} className="space-y-1 bg-muted/30 rounded-2xl p-3">
                    <p className="px-3 py-1 text-sm font-bold text-primary uppercase tracking-wide">{link.name}</p>
                    {link.children.map((child) => (
                      <div key={child.name} className="space-y-1">
                        {child.children ? (
                          <div className="pl-4 border-l-2 border-primary/10 ml-3 py-1 space-y-1">
                            <p className="text-xs font-semibold text-muted-foreground">{child.name}</p>
                            {child.children.map((subChild) => (
                              <Link
                                key={subChild.path}
                                to={subChild.path}
                                className="block px-3 py-2 text-sm text-foreground hover:text-primary rounded-lg transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {subChild.name}
                              </Link>
                            ))}
                          </div>
                        ) : (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="block px-3 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-muted rounded-lg transition-all"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {child.name}
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-4 py-3 text-sm font-medium hover:text-primary hover:bg-muted rounded-full transition-all ${isActive(link.path) ? "bg-muted text-primary" : "text-foreground"
                      }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                )
              )}
              {/* Mobile CTA */}
              <div className="pt-4 px-2">
                <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-6 font-bold text-base shadow-lg shadow-primary/20">
                  <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact Us</Link>
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
