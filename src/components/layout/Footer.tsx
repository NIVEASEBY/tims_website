import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import timsLogo from "@/assets/tims-logo.jpg";

const Footer = () => {
    return (
        <footer className="hero-gradient text-primary-foreground">
            <div className="container py-12">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Institute Info */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <img src={timsLogo} alt="TIMS Logo" className="h-16 w-16 rounded-full object-cover bg-white p-1" />
                            <div>
                                <h3 className="font-serif font-bold text-xl text-white">TIMS</h3>
                                <p className="text-sm text-white/90">GIDA, Gorakhpur</p>
                            </div>
                        </div>
                        <p className="text-sm text-white/80 leading-relaxed font-medium">
                            Tahira Institute of Medical Sciences is a premier pharmacy college committed to excellence in pharmaceutical education and research.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif font-bold text-lg mb-6 text-secondary underline decoration-secondary/30 underline-offset-8">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            {[
                                { name: "About Us", path: "/about" },
                                { name: "B.Pharm Program", path: "/academics/bpharm" },
                                { name: "D.Pharm Program", path: "/academics/dpharm" },
                                { name: "Admission Process", path: "/admissions/process" },
                                { name: "Faculty", path: "/faculty" },
                                { name: "Gallery", path: "/gallery/infrastructure" },
                                { name: "Contact Us", path: "/contact" },
                            ].map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="text-white/80 hover:text-white hover:underline transition-colors font-medium">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Important Links */}
                    <div>
                        <h4 className="font-serif font-bold text-lg mb-6 text-secondary underline decoration-secondary/30 underline-offset-8">Important Links</h4>
                        <ul className="space-y-3 text-sm">
                            {[
                                { name: "Grievance Redressal", path: "/grievance/redressal" },
                                { name: "Anti-Ragging Committee", path: "/grievance/anti-ragging" },
                                { name: "Fee Structure", path: "/admissions/fees" },
                                { name: "Placement", path: "/placement" },
                                { name: "Alumni", path: "/alumni" },
                                { name: "Why TIMS", path: "/why-tims" },
                            ].map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="text-white/80 hover:text-white hover:underline transition-colors font-medium">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-serif font-bold text-lg mb-6 text-secondary underline decoration-secondary/30 underline-offset-8">Contact Us</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 mt-0.5 shrink-0 text-secondary" />
                                <span className="text-white/90 leading-relaxed font-medium">
                                    Plot No. BL-02, Sector-7, GIDA,<br />
                                    Gorakhpur – 273209,<br />
                                    Uttar Pradesh, India
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 shrink-0 text-secondary" />
                                <div className="text-white/90 font-medium">
                                    <a href="tel:+917860021723" className="hover:text-white hover:underline">+91-7860021723</a>
                                    <span className="mx-2">/</span>
                                    <a href="tel:+917607764379" className="hover:text-white hover:underline">+91-7607764379</a>
                                </div>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 shrink-0 text-secondary" />
                                <a href="mailto:timsgida@gmail.com" className="text-white/90 font-medium hover:text-white hover:underline">
                                    timsgida@gmail.com
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Clock className="h-5 w-5 shrink-0 text-secondary" />
                                <span className="text-white/90 font-medium">Mon - Sat: 9:00 AM - 5:00 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Approvals */}
                <div className="mt-12 pt-8 border-t border-white/10">
                    <div className="text-center text-sm text-white/70">
                        <p className="mb-3 font-medium">
                            <strong className="text-secondary">Approvals:</strong> Pharmacy Council of India (PCI) & AICTE
                        </p>
                        <p className="font-medium">
                            <strong className="text-secondary font-bold">Affiliations:</strong> Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow & Board of Technical Education (BTE), Lucknow
                        </p>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-6 pt-6 border-t border-primary-foreground/20 text-center text-sm opacity-70">
                    <p>© {new Date().getFullYear()} Tahira Institute of Medical Sciences. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
