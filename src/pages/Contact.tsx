import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const Contact = () => {
    return (
        <Layout>
            <div className="bg-background">
                {/* Hero Section */}
                <section className="hero-gradient text-primary-foreground py-16">
                    <div className="container text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Contact Us</h1>
                        <p className="text-lg opacity-90 max-w-2xl mx-auto">
                            Have questions about our programs, admissions, or anything else? Our team is here to help you.
                        </p>
                    </div>
                </section>

                {/* Main Content */}
                <section className="py-16 container">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Left Column: Address & Info */}
                        <div className="space-y-10">
                            <div>
                                <h2 className="text-2xl font-bold mb-6 font-serif border-b-2 border-primary pb-2 inline-block">Address</h2>
                                <div className="space-y-6">
                                    <div className="flex gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full h-min">
                                            <MapPin className="text-primary h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg mb-1">Tahira Institute of Medical Sciences</h3>
                                            <p className="text-muted-foreground leading-relaxed">
                                                Plot No. BL-02, Sector-7, GIDA,<br />
                                                Gorakhpur – 273209,<br />
                                                Uttar Pradesh, India
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full h-min">
                                            <Phone className="text-primary h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg mb-1">Call Us</h3>
                                            <div className="space-y-1 text-muted-foreground font-medium">
                                                <a href="tel:+917860021723" className="block hover:text-primary transition-colors">+91-7860021723</a>
                                                <a href="tel:+917607764379" className="block hover:text-primary transition-colors">+91-7607764379</a>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full h-min">
                                            <Mail className="text-primary h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg mb-1">Email Us</h3>
                                            <div className="space-y-1 text-muted-foreground font-medium">
                                                <a href="mailto:timsgida@gmail.com" className="block hover:text-primary transition-colors">timsgida@gmail.com</a>
                                                <a href="mailto:info@tims.ac.in" className="block hover:text-primary transition-colors">info@tims.ac.in</a>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full h-min">
                                            <Linkedin className="text-primary h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg mb-3">Follow Us</h3>
                                            <div className="flex gap-3">
                                                <Button variant="outline" size="icon" className="rounded-full hover:bg-primary hover:text-white transition-all">
                                                    <Facebook className="h-5 w-5" />
                                                </Button>
                                                <Button variant="outline" size="icon" className="rounded-full hover:bg-primary hover:text-white transition-all">
                                                    <Twitter className="h-5 w-5" />
                                                </Button>
                                                <Button variant="outline" size="icon" className="rounded-full hover:bg-primary hover:text-white transition-all">
                                                    <Instagram className="h-5 w-5" />
                                                </Button>
                                                <Button variant="outline" size="icon" className="rounded-full hover:bg-primary hover:text-white transition-all">
                                                    <Linkedin className="h-5 w-5" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Enquiry Form */}
                        <div>
                            <Card className="border-none shadow-xl card-shadow">
                                <CardContent className="p-8">
                                    <h2 className="text-2xl font-bold mb-6 font-serif">Enquiry & Information</h2>
                                    <form className="space-y-4">
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold" htmlFor="name">Name</label>
                                                <Input id="name" placeholder="Your Full Name" className="bg-muted/50 border-none" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold" htmlFor="email">Email address</label>
                                                <Input id="email" type="email" placeholder="email@example.com" className="bg-muted/50 border-none" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold" htmlFor="phone">Contact Number</label>
                                            <Input id="phone" placeholder="+91 00000 00000" className="bg-muted/50 border-none" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold" htmlFor="message">Message</label>
                                            <Textarea id="message" placeholder="How can we help you?" className="min-h-[150px] bg-muted/50 border-none resize-none" />
                                        </div>

                                        <div className="flex items-center justify-between pt-4">
                                            <div className="bg-muted px-4 py-2 rounded text-sm font-mono flex items-center gap-2">
                                                <span>11 + 1 = </span>
                                                <Input className="w-12 h-8 bg-background border-muted text-center p-0" />
                                            </div>
                                            <Button className="bg-accent hover:bg-accent/90 text-white font-bold px-8 py-6 rounded-md shadow-lg transition-transform hover:scale-105 active:scale-95 flex items-center gap-2">
                                                SUBMIT
                                                <Send className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* Map Section */}
                <section className="w-full h-[500px] bg-muted border-y order-last">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3563.137009188839!2d83.27384110000001!3d26.7400036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3991473552a388f9%3A0xe7f19f9ba0d108f6!2sTIMS%20College!5e0!3m2!1sen!2sin!4v1770377622310!5m2!1sen!2sin"
                        className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500 border-0"
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </section>

                {/* Bottom Banner */}
                <section className="bg-black text-white py-12">
                    <div className="container flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-center md:text-left">
                            <h2 className="text-2xl md:text-3xl font-bold mb-2 font-serif">Be a TIMS Professional for a Day!</h2>
                            <p className="opacity-80 max-w-xl">
                                Visiting campus is the best way to discover if TIMS is the right fit for you. Explore our labs, talk to students and professors.
                            </p>
                        </div>
                        <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold px-10 py-7 rounded-full text-lg shadow-[0_0_20px_rgba(255,107,31,0.4)]">
                            VISIT CAMPUS
                        </Button>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default Contact;
