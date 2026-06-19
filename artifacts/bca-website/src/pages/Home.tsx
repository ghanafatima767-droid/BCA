import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { MessageCircle, BookOpen, Award, GraduationCap, FlaskConical, Zap, Briefcase, Star, Menu, X, CheckCircle, ChevronRight, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import useEmblaCarousel from "embla-carousel-react";

// --- VALIDATION SCHEMA ---
const contactFormSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Invalid email address"),
  course: z.string().min(1, "Please select a course"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toast } = useToast();
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "center" });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Courses", href: "#courses" },
    { name: "Spoken English", href: "#spoken-english" },
    { name: "Reviews", href: "#reviews" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const courses = [
    { title: "Spoken English Course", icon: <MessageCircle className="w-8 h-8 text-primary" />, desc: "Master fluent communication." },
    { title: "Basic English Grammar", icon: <BookOpen className="w-8 h-8 text-accent" />, desc: "Strong foundation in grammar rules." },
    { title: "IELTS Preparation Basics", icon: <Award className="w-8 h-8 text-primary" />, desc: "Achieve your target band score." },
    { title: "Matric Coaching", icon: <GraduationCap className="w-8 h-8 text-accent" />, desc: "Comprehensive academic support." },
    { title: "FSC Coaching", icon: <FlaskConical className="w-8 h-8 text-primary" />, desc: "Excel in science subjects." },
    { title: "Confidence Building", icon: <Zap className="w-8 h-8 text-accent" />, desc: "Overcome stage fright and shine." },
    { title: "Interview Preparation", icon: <Briefcase className="w-8 h-8 text-primary" />, desc: "Nail your dream job interview." },
    { title: "Personality Development", icon: <Star className="w-8 h-8 text-accent" />, desc: "Transform your overall persona." },
  ];

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { fullName: "", phone: "", email: "", course: "", message: "" },
  });

  const onSubmit = (data: ContactFormValues) => {
    toast({
      title: "Inquiry Sent Successfully!",
      description: "We will contact you shortly.",
      variant: "default",
    });
    form.reset();
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-4xl md:text-6xl font-heading font-black text-gradient mb-8"
        >
          BCA
        </motion.div>
        <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-accent"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
          />
        </div>
        <p className="mt-4 text-muted-foreground animate-pulse font-sans">Loading brilliance...</p>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-white">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-background/60 backdrop-blur-xl border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#home" className="text-3xl font-heading font-black text-gradient tracking-tight">
            BCA
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 glow-hover font-bold tracking-wide">
              Enroll Now
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden absolute top-20 left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-medium text-white/80 hover:text-white block py-2"
              >
                {link.name}
              </a>
            ))}
            <Button className="w-full mt-4 bg-primary text-white font-bold rounded-full">Enroll Now</Button>
          </motion.div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px] mix-blend-screen" />
          
          <span className="absolute top-32 left-10 text-8xl font-black text-white/5 animate-float select-none">A</span>
          <span className="absolute bottom-40 right-20 text-9xl font-black text-white/5 animate-float-delayed select-none">B</span>
          <span className="absolute top-1/2 right-1/3 text-7xl font-black text-white/5 animate-float select-none">C</span>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl"
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-semibold text-sm mb-6">
              Welcome to Brilliant Coaching Academy
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-black leading-[1.1] mb-6">
              Speak English Confidently & <span className="text-gradient">Build Your Future</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 font-sans font-light leading-relaxed">
              Professional Coaching, Spoken English Training & Academic Success Programs located in Green Acres Town, Mardan.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg glow-hover font-bold">
                Join Now
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg border-white/20 hover:bg-white/5 text-white font-bold">
                Explore Courses
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 glass-panel p-2">
              <img 
                src="/images/hero.png" 
                alt="Students learning at BCA" 
                className="w-full h-auto rounded-[2rem] object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -left-6 glass-panel p-6 flex items-center gap-4 animate-float">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                  <CheckCircle className="text-background w-6 h-6" />
                </div>
                <div>
                  <p className="text-white font-bold font-heading">Expert Mentors</p>
                  <p className="text-sm text-muted-foreground">Learn from the best</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-black">About BCA</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                BCA focuses on transforming students into confident English speakers and academic achievers through practical, immersive learning sessions in a friendly, encouraging environment. We don't just teach; we shape personalities that succeed globally.
              </p>
              <ul className="space-y-4 pt-4">
                {['Interactive Learning Methods', 'Personalized Attention', 'Modern Infrastructure'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-accent" />
                    </div>
                    <span className="font-medium text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { number: "500+", label: "Students Trained" },
                { number: "95%", label: "Success Rate" },
                { number: "8", label: "Courses Offered" },
                { number: "3+", label: "Years Excellence" }
              ].map((stat, i) => (
                <div key={i} className="glass-panel p-8 text-center hover:bg-white/5 transition-colors">
                  <div className="text-4xl font-black text-gradient mb-2">{stat.number}</div>
                  <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- COURSES SECTION --- */}
      <section id="courses" className="py-24 bg-card/30 relative">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">Our Programs</h2>
            <p className="text-muted-foreground text-lg">Comprehensive courses designed to unlock your ultimate potential.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
            {courses.map((course, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-[250px] w-full transform-style-3d cursor-pointer"
              >
                {/* Front */}
                <div className="absolute inset-0 glass-panel p-6 flex flex-col items-center justify-center text-center backface-hidden transition-all duration-500 group-hover:rotate-y-180">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    {course.icon}
                  </div>
                  <h3 className="font-heading font-bold text-lg">{course.title}</h3>
                </div>
                {/* Back */}
                <div className="absolute inset-0 glass-panel bg-primary/10 border-primary/30 p-6 flex flex-col items-center justify-center text-center backface-hidden rotate-y-180 transition-all duration-500">
                  <p className="font-medium text-white/90 mb-6">{course.desc}</p>
                  <Button variant="ghost" className="rounded-full border border-white/20 hover:bg-white/10">Learn More</Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE BCA --- */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-heading font-black text-center mb-16">Why Choose BCA?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Improve English Speaking Skills",
              "Confidence Building",
              "Experienced Coaching Style",
              "Friendly Learning Environment",
              "Practical Learning Sessions",
              "Affordable Fee Structure"
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-colors"
              >
                <CheckCircle className="w-6 h-6 text-accent shrink-0 mt-1" />
                <div>
                  <h3 className="font-heading font-bold text-xl mb-2">{feature}</h3>
                  <p className="text-muted-foreground text-sm">Experience education that goes beyond textbooks, focusing on real-world application.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SPOKEN ENGLISH SECTION --- */}
      <section id="spoken-english" className="py-24 bg-card/40 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative glass-panel p-2 rounded-[2rem]">
                <img 
                  src="/images/spoken.png" 
                  alt="Student speaking confidently" 
                  className="w-full h-auto rounded-3xl aspect-[4/3] object-cover"
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-black mb-6">Master Spoken English</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Build flawless communication skills for job interviews, IELTS, and daily life. Our immersive methodology ensures you stop translating in your head and start thinking in English.
              </p>
              
              <div className="space-y-6">
                {[
                  { label: "Pronunciation & Accent", val: 90 },
                  { label: "Fluency & Flow", val: 85 },
                  { label: "Grammar Application", val: 95 },
                  { label: "Vocabulary Range", val: 80 },
                  { label: "Public Speaking Confidence", val: 100 }
                ].map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-sm tracking-wide">{skill.label}</span>
                      <span className="text-accent text-sm font-bold">{skill.val}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.val}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- REVIEWS SECTION --- */}
      <section id="reviews" className="py-24 overflow-hidden relative">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-heading font-black text-center mb-16">What Our Students Say</h2>
          
          <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {[
                { text: "BCA completely transformed my English speaking ability. I now speak with confidence at interviews!", author: "Ahmad K., Mardan" },
                { text: "The teachers here are incredibly supportive and the environment is amazing.", author: "Sara M., Mardan" },
                { text: "I improved my English grammar and pronunciation within just 2 months at BCA.", author: "Usman A., Mardan" },
                { text: "Best academy for IELTS preparation in the region. Highly recommend!", author: "Fatima N., Mardan" },
                { text: "The Confidence Building Program changed how I present myself professionally.", author: "Bilal R., Mardan" },
              ].map((review, i) => (
                <div key={i} className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-6">
                  <div className="glass-panel p-8 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex gap-1 mb-6">
                        {[1,2,3,4,5].map(star => (
                          <Star key={star} className="w-5 h-5 fill-accent text-accent" />
                        ))}
                      </div>
                      <p className="text-lg leading-relaxed text-white/90 italic mb-6">"{review.text}"</p>
                    </div>
                    <div className="font-heading font-bold text-primary">{review.author}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section id="gallery" className="py-24 bg-card/20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-heading font-black text-center mb-16">Academy Life</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: num * 0.1 }}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer border border-white/5 ${num === 2 || num === 6 ? 'sm:col-span-2' : ''}`}
              >
                <img 
                  src={`/images/gallery-${num}.png`} 
                  alt={`BCA Gallery ${num}`} 
                  className="w-full h-full object-cover aspect-[4/3] group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                    {num}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 relative">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-heading font-black text-center mb-16">Get In Touch</h2>
          
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3 glass-panel p-8 md:p-10">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="bg-background/50 border-white/10 focus-visible:ring-primary" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+92 3XX XXXXXXX" className="bg-background/50 border-white/10 focus-visible:ring-primary" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" className="bg-background/50 border-white/10 focus-visible:ring-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="course"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Course Interested In</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background/50 border-white/10 focus-visible:ring-primary">
                              <SelectValue placeholder="Select a course" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {courses.map((c, i) => (
                              <SelectItem key={i} value={c.title}>{c.title}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="How can we help you?" className="bg-background/50 border-white/10 focus-visible:ring-primary min-h-[120px]" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 text-white rounded-xl glow-hover">
                    Send Inquiry
                  </Button>
                </form>
              </Form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-panel p-8 space-y-8 h-full flex flex-col justify-center">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg mb-1">Phone</h4>
                    <p className="text-muted-foreground">+92 311 9651402</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg mb-1">Address</h4>
                    <p className="text-muted-foreground leading-relaxed">Green Acres Town, Mardan,<br/>Pakistan</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg mb-1">Office Hours</h4>
                    <p className="text-muted-foreground">Mon–Sat, 9:00 AM – 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-background pt-16 pb-8 border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <a href="#home" className="text-3xl font-heading font-black text-gradient tracking-tight inline-block mb-4">
                BCA
              </a>
              <p className="text-muted-foreground mb-6">Learn Skills, Speak Confidently, Succeed Globally. Premium coaching for ambitious students.</p>
            </div>
            
            <div>
              <h4 className="font-heading font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <ChevronRight className="w-4 h-4" /> {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-heading font-bold text-lg mb-6">Connect</h4>
              <p className="text-muted-foreground mb-2">+92 311 9651402</p>
              <p className="text-muted-foreground">Green Acres Town, Mardan</p>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center text-sm text-muted-foreground flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2024 BCA — Brilliant Coaching Academy. All rights reserved.</p>
            <p>Designed for Ambition.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
