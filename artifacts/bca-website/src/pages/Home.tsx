import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  MessageCircle, BookOpen, Award, GraduationCap, FlaskConical,
  Zap, Briefcase, Star, Menu, X, CheckCircle, Phone, MapPin, Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import useEmblaCarousel from "embla-carousel-react";

const contactFormSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Invalid email address"),
  course: z.string().min(1, "Please select a course"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
type ContactFormValues = z.infer<typeof contactFormSchema>;

/* ── Floating letter spec ── */
interface FloatLetter { char: string; top: string; left: string; size: string; color: string; anim: string; }

const HERO_LETTERS: FloatLetter[] = [
  { char: "A", top: "8%",  left: "3%",  size: "10rem", color: "fl-blue",  anim: "anim-1" },
  { char: "B", top: "70%", left: "88%", size: "12rem", color: "fl-green", anim: "anim-2" },
  { char: "C", top: "45%", left: "68%", size: "8rem",  color: "fl-white", anim: "anim-3" },
  { char: "D", top: "15%", left: "75%", size: "6rem",  color: "fl-blue",  anim: "anim-4" },
  { char: "E", top: "82%", left: "12%", size: "9rem",  color: "fl-green", anim: "anim-5" },
  { char: "F", top: "30%", left: "90%", size: "7rem",  color: "fl-white", anim: "anim-6" },
  { char: "G", top: "58%", left: "5%",  size: "11rem", color: "fl-blue",  anim: "anim-7" },
  { char: "H", top: "5%",  left: "50%", size: "5rem",  color: "fl-green", anim: "anim-8" },
  { char: "I", top: "88%", left: "55%", size: "8rem",  color: "fl-white", anim: "anim-9" },
  { char: "J", top: "22%", left: "22%", size: "4rem",  color: "fl-blue",  anim: "anim-10"},
  { char: "K", top: "74%", left: "40%", size: "6rem",  color: "fl-green", anim: "anim-11"},
  { char: "L", top: "40%", left: "40%", size: "5rem",  color: "fl-white", anim: "anim-12"},
];

const SECTION_LETTERS: FloatLetter[] = [
  { char: "M", top: "10%", left: "2%",  size: "8rem",  color: "fl-blue",  anim: "anim-3" },
  { char: "N", top: "80%", left: "92%", size: "9rem",  color: "fl-green", anim: "anim-6" },
  { char: "O", top: "50%", left: "96%", size: "6rem",  color: "fl-white", anim: "anim-9" },
  { char: "P", top: "20%", left: "94%", size: "7rem",  color: "fl-blue",  anim: "anim-2" },
  { char: "Q", top: "65%", left: "1%",  size: "10rem", color: "fl-green", anim: "anim-5" },
  { char: "R", top: "5%",  left: "40%", size: "4rem",  color: "fl-white", anim: "anim-8" },
];

function FloatLayer({ letters }: { letters: FloatLetter[] }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {letters.map((l, i) => (
        <span
          key={i}
          className={`${l.color} ${l.anim}`}
          style={{ top: l.top, left: l.left, fontSize: l.size }}
        >
          {l.char}
        </span>
      ))}
    </div>
  );
}

const navLinks = [
  { name: "Home",          href: "#home" },
  { name: "About",         href: "#about" },
  { name: "Courses",       href: "#courses" },
  { name: "Spoken English",href: "#spoken-english" },
  { name: "Reviews",       href: "#reviews" },
  { name: "Gallery",       href: "#gallery" },
  { name: "Contact",       href: "#contact" },
];

interface Course {
  title: string;
  icon: React.ReactNode;
  tagline: string;
  duration: string;
  level: string;
  color: string;
  topics: string[];
  outcome: string;
}

const courses: Course[] = [
  {
    title: "Spoken English Course",
    icon: <MessageCircle className="w-8 h-8" />,
    tagline: "Speak freely. Speak fearlessly.",
    duration: "3 Months",
    level: "Beginner – Advanced",
    color: "from-blue-500/20 to-cyan-500/10",
    topics: ["Daily conversation practice", "Pronunciation & accent clarity", "Listening & comprehension", "Role-play real-life scenarios"],
    outcome: "Hold confident English conversations in any social or professional setting.",
  },
  {
    title: "Basic English Grammar",
    icon: <BookOpen className="w-8 h-8" />,
    tagline: "Build the foundation. Rule the language.",
    duration: "2 Months",
    level: "Beginner",
    color: "from-violet-500/20 to-purple-500/10",
    topics: ["Parts of speech & sentence structure", "Tenses (present, past, future)", "Articles, prepositions & conjunctions", "Common errors & corrections"],
    outcome: "Write and speak grammatically correct English with ease and confidence.",
  },
  {
    title: "IELTS Preparation",
    icon: <Award className="w-8 h-8" />,
    tagline: "Target your band. Achieve it.",
    duration: "2–3 Months",
    level: "Intermediate – Advanced",
    color: "from-amber-500/20 to-orange-500/10",
    topics: ["Reading & writing strategies", "Listening test techniques", "Speaking band improvement", "Full-length mock tests with feedback"],
    outcome: "Achieve your target IELTS band score for study or immigration abroad.",
  },
  {
    title: "Matric Coaching",
    icon: <GraduationCap className="w-8 h-8" />,
    tagline: "Ace your board exams.",
    duration: "Full Academic Year",
    level: "Grade 9 – 10",
    color: "from-green-500/20 to-emerald-500/10",
    topics: ["All core subjects covered", "Past paper practice & analysis", "Exam technique & time management", "Weekly progress assessments"],
    outcome: "Score high in Matric board exams with thorough subject mastery.",
  },
  {
    title: "FSC Coaching",
    icon: <FlaskConical className="w-8 h-8" />,
    tagline: "Science made simple.",
    duration: "Full Academic Year",
    level: "Grade 11 – 12",
    color: "from-teal-500/20 to-cyan-600/10",
    topics: ["Physics, Chemistry & Biology", "Numericals & concept clarity", "Lab-based question preparation", "Entry test readiness (MDCAT/ECAT)"],
    outcome: "Qualify entry tests and excel in FSC final exams with deep subject grip.",
  },
  {
    title: "Confidence Building",
    icon: <Zap className="w-8 h-8" />,
    tagline: "Overcome fear. Own the room.",
    duration: "6 Weeks",
    level: "All Levels",
    color: "from-yellow-500/20 to-amber-400/10",
    topics: ["Public speaking exercises", "Body language & eye contact", "Overcoming stage fright", "Debate & group discussion practice"],
    outcome: "Present yourself powerfully in any situation — interviews, class, or stage.",
  },
  {
    title: "Interview Preparation",
    icon: <Briefcase className="w-8 h-8" />,
    tagline: "Walk in prepared. Walk out hired.",
    duration: "4 Weeks",
    level: "Intermediate",
    color: "from-indigo-500/20 to-blue-600/10",
    topics: ["Common interview Q&A mastery", "Professional English speaking", "Mock interviews with feedback", "CV review & presentation tips"],
    outcome: "Impress employers and land the job with polished communication skills.",
  },
  {
    title: "Personality Development",
    icon: <Star className="w-8 h-8" />,
    tagline: "Become the best version of you.",
    duration: "2 Months",
    level: "All Levels",
    color: "from-pink-500/20 to-rose-500/10",
    topics: ["Professional etiquette & grooming", "Emotional intelligence training", "Leadership & communication skills", "Goal setting & mindset coaching"],
    outcome: "Project confidence, authority, and professionalism in every aspect of life.",
  },
];

const reviews = [
  { text: "BCA completely transformed my English speaking ability. I now speak with confidence at interviews!", author: "Ahmad K.", city: "Mardan" },
  { text: "The teachers are incredibly supportive. The environment makes you feel safe to make mistakes and grow.", author: "Sara M.", city: "Mardan" },
  { text: "In just 2 months I improved my grammar and pronunciation beyond what I expected. Truly world-class.", author: "Usman A.", city: "Mardan" },
  { text: "Best academy for IELTS preparation in the region. The mock tests and feedback are game-changing.", author: "Fatima N.", city: "Mardan" },
  { text: "The Confidence Building Program changed how I present myself. I feel unstoppable now.", author: "Bilal R.", city: "Mardan" },
];

const stats = [
  { number: "500+", label: "Students Trained",  color: "from-primary to-blue-400" },
  { number: "95%",  label: "Success Rate",      color: "from-accent to-emerald-400" },
  { number: "8",    label: "Courses Offered",   color: "from-primary to-accent" },
  { number: "3+",   label: "Years Excellence",  color: "from-accent to-primary" },
];

const features = [
  { title: "Improve English Speaking",   desc: "From hesitant to unstoppable — our immersive method gets you speaking fast." },
  { title: "Confidence Building",         desc: "We train mindset alongside language so you walk tall in any room." },
  { title: "Experienced Coaching",        desc: "Instructors who have guided hundreds of students to real-world success." },
  { title: "Friendly Environment",        desc: "A safe, encouraging space where mistakes are stepping stones." },
  { title: "Practical Sessions",          desc: "Role-plays, debates, and real conversations — not just textbook drills." },
  { title: "Affordable Fee Structure",    desc: "World-class education that doesn't break a Pakistani family's budget." },
];

const skills = [
  { label: "Pronunciation & Accent",     val: 90 },
  { label: "Fluency & Flow",              val: 85 },
  { label: "Grammar Application",         val: 95 },
  { label: "Vocabulary Range",            val: 80 },
  { label: "Public Speaking Confidence",  val: 100 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const slideLeft  = { hidden: { opacity: 0, x: -60 }, show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } } };
const slideRight = { hidden: { opacity: 0, x:  60 }, show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } } };
const stagger    = { show: { transition: { staggerChildren: 0.1 } } };

export default function Home() {
  const [isLoading, setIsLoading]   = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toast } = useToast();

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(scrollNext, 3800);
    return () => clearInterval(interval);
  }, [emblaApi, scrollNext]);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { fullName: "", phone: "", email: "", course: "", message: "" },
  });

  const onSubmit = (_data: ContactFormValues) => {
    toast({ title: "Inquiry Sent!", description: "We will be in touch with you shortly." });
    form.reset();
  };

  /* ── Loading Screen ── */
  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background overflow-hidden">
        <FloatLayer letters={HERO_LETTERS.slice(0, 6)} />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="text-6xl md:text-8xl font-heading font-black text-gradient mb-6 relative z-10"
        >
          BCA
        </motion.div>
        <p className="text-muted-foreground font-sans text-lg mb-8 relative z-10 tracking-widest uppercase text-sm">
          Brilliant Coaching Academy
        </p>
        <div className="w-56 h-1 bg-white/10 rounded-full overflow-hidden relative z-10">
          <motion.div
            className="h-full btn-shimmer rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.0, ease: "easeInOut" }}
          />
        </div>
        <p className="mt-5 text-muted-foreground/60 text-xs tracking-widest animate-pulse relative z-10">LOADING BRILLIANCE...</p>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-background text-foreground overflow-x-hidden selection:bg-primary/30">

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-background/70 backdrop-blur-2xl border-b border-white/8">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <span className="text-3xl font-heading font-black text-gradient tracking-tight">BCA</span>
            <span className="hidden sm:block text-xs font-sans text-muted-foreground leading-tight border-l border-white/10 pl-3">
              Brilliant<br />Coaching Academy
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-white rounded-lg hover:bg-white/5 transition-all"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact">
              <Button className="btn-shimmer text-white rounded-full px-8 h-11 font-bold tracking-wide shadow-lg shadow-primary/20">
                Enroll Now
              </Button>
            </a>
          </div>

          <button
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden absolute top-20 left-0 right-0 bg-background/98 backdrop-blur-2xl border-b border-white/10 p-6 flex flex-col gap-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-base font-medium text-white/80 hover:text-white px-4 py-3 rounded-xl hover:bg-white/5 transition-all"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" className="mt-3">
              <Button className="w-full btn-shimmer text-white font-bold rounded-full h-12">Enroll Now</Button>
            </a>
          </motion.div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="home" className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
        {/* Glow orbs */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 left-1/5 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[140px]" />
          <div className="absolute bottom-1/5 right-1/5 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[160px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[200px]" />
        </div>
        <FloatLayer letters={HERO_LETTERS} />

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center py-16">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="max-w-2xl"
          >
            <motion.div variants={fadeUp} className="mb-6">
              <span className="section-badge">Welcome to Brilliant Coaching Academy</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-heading font-black leading-[1.05] tracking-tight mb-6"
            >
              Speak English<br />
              <span className="text-gradient italic">Confidently</span><br />
              & Build Your<br />
              <span className="text-gradient">Future</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-muted-foreground mb-10 font-sans font-light leading-relaxed max-w-xl"
            >
              Professional Coaching, Spoken English Training & Academic Success Programs in Green Acres Town, Mardan.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a href="#contact">
                <Button
                  size="lg"
                  className="btn-shimmer text-white rounded-full px-10 h-14 text-base glow-hover font-bold tracking-wide shadow-xl shadow-primary/25"
                  data-testid="button-join-now"
                >
                  Join Now
                </Button>
              </a>
              <a href="#courses">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-10 h-14 text-base border-white/20 hover:bg-white/8 hover:border-white/40 text-white font-semibold transition-all"
                  data-testid="button-explore-courses"
                >
                  Explore Courses
                </Button>
              </a>
            </motion.div>

            {/* Quick trust strip */}
            <motion.div variants={fadeUp} className="mt-12 flex flex-wrap gap-6">
              {[["500+","Students"], ["95%","Success"], ["3+","Years"]].map(([n, l]) => (
                <div key={l} className="text-center">
                  <div className="text-2xl font-heading font-black text-gradient">{n}</div>
                  <div className="text-xs text-muted-foreground font-sans mt-0.5">{l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="relative hidden lg:block"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/10 rounded-[3rem] blur-2xl" />
            <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 glass-panel p-2">
              <img
                src="/images/hero.png"
                alt="Students learning at BCA"
                className="w-full h-auto rounded-[2rem] object-cover aspect-[4/3]"
              />
            </div>
            <div className="absolute -bottom-6 -left-8 glass-panel p-5 flex items-center gap-4 animate-float border-primary/20">
              <div className="w-11 h-11 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center">
                <CheckCircle className="text-accent w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-heading font-bold text-sm">Expert Mentors</p>
                <p className="text-xs text-muted-foreground">Learn from the best</p>
              </div>
            </div>
            <div className="absolute -top-4 -right-6 glass-panel px-5 py-3 animate-float-delayed border-accent/20">
              <p className="text-accent font-heading font-black text-2xl">8</p>
              <p className="text-xs text-muted-foreground font-sans">Programs</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-28 relative overflow-hidden">
        <FloatLayer letters={SECTION_LETTERS.slice(0, 3)} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              variants={slideLeft} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="space-y-7"
            >
              <span className="section-badge">About BCA</span>
              <h2 className="text-4xl md:text-5xl xl:text-6xl font-heading font-black leading-tight">
                Where Potential<br />Meets <span className="text-gradient">Purpose</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                BCA transforms students into confident English speakers and academic achievers through practical, immersive learning. We don't just teach language — we shape the kind of personality that succeeds on a global stage.
              </p>
              <ul className="space-y-4 pt-2">
                {["Interactive, immersive learning methods", "Personalized attention for every student", "Modern, motivating infrastructure"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/90 font-medium">
                    <div className="w-6 h-6 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0">
                      <CheckCircle className="w-3.5 h-3.5 text-accent" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#contact">
                <Button className="mt-2 btn-shimmer text-white rounded-full px-8 h-12 font-bold glow-hover" data-testid="button-about-enroll">
                  Start Your Journey
                </Button>
              </a>
            </motion.div>

            <motion.div
              variants={slideRight} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="grid grid-cols-2 gap-5"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  className="glass-panel p-8 text-center hover:border-primary/30 transition-all hover:scale-[1.03] group"
                >
                  <div className={`text-5xl font-heading font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                    {stat.number}
                  </div>
                  <div className="text-sm font-sans font-medium text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── COURSES ── */}
      <section id="courses" className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(180deg, transparent 0%, hsl(var(--card)/0.3) 50%, transparent 100%)" }}>
        <FloatLayer letters={SECTION_LETTERS.slice(3, 6)} />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="section-badge mb-5 inline-block">Our Programs</span>
            <h2 className="text-4xl md:text-5xl xl:text-6xl font-heading font-black leading-tight mb-4">
              Courses Built for <span className="text-gradient">Real Success</span>
            </h2>
            <p className="text-muted-foreground text-lg font-light">Hover any card to see full course details. Tap on mobile.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 perspective-1000">
            {courses.map((course, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                className="group relative h-[340px] w-full transform-style-3d cursor-pointer"
                data-testid={`card-course-${i}`}
              >
                {/* ── FRONT ── */}
                <div className="absolute inset-0 glass-panel p-6 flex flex-col items-start justify-between backface-hidden transition-all duration-700 group-hover:rotate-y-180 border-white/8 hover:border-primary/25 overflow-hidden">
                  {/* Background number watermark */}
                  <span className="absolute -bottom-3 -right-2 text-8xl font-black text-white/[0.04] font-heading select-none leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.color} border border-white/10 flex items-center justify-center text-primary shrink-0`}>
                    {course.icon}
                  </div>

                  <div className="mt-auto">
                    <h3 className="font-heading font-black text-lg leading-snug mb-2">{course.title}</h3>
                    <p className="text-xs text-muted-foreground font-sans italic leading-relaxed">{course.tagline}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      <span className="inline-flex items-center gap-1 text-[10px] font-sans font-semibold tracking-wide bg-primary/10 border border-primary/20 text-primary rounded-full px-2.5 py-0.5">
                        {course.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-sans font-semibold tracking-wide bg-accent/10 border border-accent/20 text-accent rounded-full px-2.5 py-0.5">
                        {course.level}
                      </span>
                    </div>
                    <p className="text-[10px] text-muted-foreground/50 mt-3 font-sans flex items-center gap-1">
                      <span className="inline-block w-3 h-px bg-primary/40" /> Hover to see details
                    </p>
                  </div>
                </div>

                {/* ── BACK ── */}
                <div className={`absolute inset-0 glass-panel bg-gradient-to-br ${course.color} border border-white/12 p-5 flex flex-col justify-between backface-hidden rotate-y-180 transition-all duration-700 overflow-hidden`}>
                  {/* Header */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="text-primary">{course.icon}</div>
                      <h3 className="font-heading font-black text-sm leading-tight">{course.title}</h3>
                    </div>
                    <div className="w-full h-px bg-gradient-to-r from-primary/40 to-transparent mb-3" />

                    {/* Topics */}
                    <ul className="space-y-1.5">
                      {course.topics.map((topic, t) => (
                        <li key={t} className="flex items-start gap-2 text-xs font-sans text-white/85">
                          <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Outcome + CTA */}
                  <div>
                    <div className="bg-black/20 rounded-xl p-3 mb-3 border border-white/8">
                      <p className="text-[10px] font-heading font-bold text-accent uppercase tracking-widest mb-1">You will achieve</p>
                      <p className="text-xs text-white/90 font-sans leading-snug">{course.outcome}</p>
                    </div>
                    <a href="#contact">
                      <Button
                        size="sm"
                        className="w-full btn-shimmer text-white rounded-xl h-9 text-xs font-bold tracking-wide"
                        data-testid={`button-enroll-${i}`}
                      >
                        Enroll in This Course
                      </Button>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE BCA ── */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,hsl(var(--primary)/0.08),transparent)] pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="section-badge mb-5 inline-block">Why BCA</span>
            <h2 className="text-4xl md:text-5xl xl:text-6xl font-heading font-black">
              Why Students Choose <span className="text-gradient">BCA</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.93 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-5 p-7 rounded-2xl bg-white/3 border border-white/6 hover:border-primary/25 hover:bg-white/5 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                  <CheckCircle className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1.5">{f.title}</h3>
                  <p className="text-muted-foreground text-sm font-sans leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPOKEN ENGLISH ── */}
      <section id="spoken-english" className="py-28 relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsl(var(--card)/0.5) 0%, transparent 60%)" }} />
        <FloatLayer letters={[
          { char: "S", top: "5%",  left: "85%", size: "9rem",  color: "fl-blue",  anim: "anim-4" },
          { char: "T", top: "80%", left: "3%",  size: "10rem", color: "fl-green", anim: "anim-7" },
        ]} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div variants={slideLeft} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/10 to-primary/10 rounded-[3rem] blur-2xl pointer-events-none" />
              <div className="relative glass-panel p-2 rounded-[2.5rem] border-accent/15">
                <img
                  src="/images/spoken.png"
                  alt="Student speaking confidently"
                  className="w-full h-auto rounded-3xl aspect-[4/3] object-cover"
                />
              </div>
            </motion.div>

            <motion.div variants={slideRight} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <span className="section-badge mb-5 inline-block">Spoken English</span>
              <h2 className="text-4xl md:text-5xl xl:text-6xl font-heading font-black leading-tight mb-6">
                Master <span className="text-gradient">Spoken</span><br />English
              </h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Stop translating in your head. Our immersive methodology builds the neural pathways that let you think, feel, and dream in English — for interviews, IELTS, and daily life.
              </p>
              <div className="space-y-7">
                {skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2.5">
                      <span className="font-heading font-semibold text-sm tracking-wide">{skill.label}</span>
                      <span className="text-accent text-sm font-bold font-sans">{skill.val}%</span>
                    </div>
                    <div className="h-2.5 bg-white/8 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.val}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: i * 0.12, ease: "easeOut" }}
                        className="h-full rounded-full btn-shimmer"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="reviews" className="py-28 overflow-hidden relative">
        <FloatLayer letters={[
          { char: "U", top: "10%", left: "1%",  size: "8rem",  color: "fl-blue",  anim: "anim-3" },
          { char: "V", top: "75%", left: "93%", size: "9rem",  color: "fl-green", anim: "anim-6" },
        ]} />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-16">
            <span className="section-badge mb-5 inline-block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl xl:text-6xl font-heading font-black">
              What Our <span className="text-gradient">Students</span> Say
            </h2>
          </motion.div>

          <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
            <div className="flex touch-pan-y gap-0">
              {reviews.map((review, i) => (
                <div key={i} className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.33%] px-3">
                  <div className="glass-panel p-8 h-full flex flex-col justify-between hover:border-primary/20 transition-all">
                    <div>
                      <div className="flex gap-1 mb-5">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="text-lg leading-relaxed text-white/88 font-sans font-light italic mb-6">
                        &ldquo;{review.text}&rdquo;
                      </p>
                    </div>
                    <div>
                      <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-accent mb-4 rounded-full" />
                      <div className="font-heading font-bold text-white">{review.author}</div>
                      <div className="text-xs text-muted-foreground font-sans mt-0.5">{review.city}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="py-28 relative" style={{ background: "linear-gradient(180deg, transparent, hsl(var(--card)/0.2) 50%, transparent)" }}>
        <div className="container mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-16">
            <span className="section-badge mb-5 inline-block">Gallery</span>
            <h2 className="text-4xl md:text-5xl xl:text-6xl font-heading font-black">
              Academy <span className="text-gradient">Life</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {[1,2,3,4,5,6].map((num) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: num * 0.09 }}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer border border-white/6 ${num === 1 ? "col-span-2 row-span-1" : ""}`}
                data-testid={`img-gallery-${num}`}
              >
                <img
                  src={`/images/gallery-${num}.png`}
                  alt={`BCA Academy ${num}`}
                  className={`w-full object-cover group-hover:scale-108 transition-transform duration-700 ${num === 1 ? "aspect-[16/7]" : "aspect-[4/3]"}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <span className="text-xs font-heading font-bold text-white/80 tracking-widest uppercase">BCA Academy</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,hsl(var(--primary)/0.07),transparent)] pointer-events-none" />
        <FloatLayer letters={[
          { char: "W", top: "5%",  left: "90%", size: "8rem",  color: "fl-blue",  anim: "anim-5" },
          { char: "X", top: "85%", left: "0%",  size: "9rem",  color: "fl-green", anim: "anim-10"},
        ]} />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-16">
            <span className="section-badge mb-5 inline-block">Contact Us</span>
            <h2 className="text-4xl md:text-5xl xl:text-6xl font-heading font-black">
              Start Your Journey <span className="text-gradient">Today</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-lg font-light max-w-xl mx-auto">
              Fill in the form and our team will reach out to guide you toward the right program.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Form */}
            <motion.div variants={slideLeft} initial="hidden" whileInView="show" viewport={{ once: true }} className="lg:col-span-3">
              <div className="glass-panel p-8 md:p-10">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="fullName" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/70 text-xs font-heading font-semibold tracking-widest uppercase">Full Name</FormLabel>
                          <FormControl>
                            <Input data-testid="input-fullname" placeholder="Ahmad Khan" className="bg-background/60 border-white/10 focus-visible:ring-primary h-12 font-sans" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/70 text-xs font-heading font-semibold tracking-widest uppercase">Phone Number</FormLabel>
                          <FormControl>
                            <Input data-testid="input-phone" placeholder="+92 3XX XXXXXXX" className="bg-background/60 border-white/10 focus-visible:ring-primary h-12 font-sans" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70 text-xs font-heading font-semibold tracking-widest uppercase">Email Address</FormLabel>
                        <FormControl>
                          <Input data-testid="input-email" placeholder="you@example.com" className="bg-background/60 border-white/10 focus-visible:ring-primary h-12 font-sans" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="course" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70 text-xs font-heading font-semibold tracking-widest uppercase">Course Interested In</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-course" className="bg-background/60 border-white/10 h-12 focus-visible:ring-primary">
                              <SelectValue placeholder="Select a program" />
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
                    )} />

                    <FormField control={form.control} name="message" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70 text-xs font-heading font-semibold tracking-widest uppercase">Message</FormLabel>
                        <FormControl>
                          <Textarea data-testid="input-message" placeholder="Tell us about your goals..." className="bg-background/60 border-white/10 focus-visible:ring-primary min-h-[130px] font-sans" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <Button
                      type="submit"
                      data-testid="button-submit-inquiry"
                      className="w-full h-14 text-base font-bold btn-shimmer text-white rounded-xl glow-hover tracking-wide"
                    >
                      Send Inquiry
                    </Button>
                  </form>
                </Form>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div variants={slideRight} initial="hidden" whileInView="show" viewport={{ once: true }} className="lg:col-span-2 space-y-5">
              <div className="glass-panel p-8 space-y-8">
                {[
                  { icon: <Phone className="w-5 h-5 text-primary" />, bg: "bg-primary/15 border-primary/25", title: "Phone", body: "+92 311 9651402" },
                  { icon: <MapPin className="w-5 h-5 text-accent" />, bg: "bg-accent/15 border-accent/25", title: "Address", body: "Green Acres Town, Mardan, Pakistan" },
                  { icon: <Clock className="w-5 h-5 text-primary" />, bg: "bg-primary/15 border-primary/25", title: "Office Hours", body: "Monday – Saturday\n9:00 AM – 6:00 PM" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-xl border ${item.bg} flex items-center justify-center shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-base mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm font-sans leading-relaxed whitespace-pre-line">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="glass-panel overflow-hidden p-1 rounded-2xl">
                <iframe
                  title="BCA Location"
                  src="https://maps.google.com/maps?q=Mardan,Pakistan&output=embed"
                  className="w-full h-52 rounded-xl border-0"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative border-t border-white/8 pt-16 pb-8">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30 pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="text-3xl font-heading font-black text-gradient mb-3">BCA</div>
              <p className="text-muted-foreground text-sm font-sans leading-relaxed mb-4">
                Brilliant Coaching Academy & Spoken English<br />Green Acres Town, Mardan, Pakistan
              </p>
              <p className="text-xs text-muted-foreground/60 font-sans italic">
                "Learn Skills, Speak Confidently, Succeed Globally"
              </p>
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm tracking-widest uppercase mb-5 text-white/60">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map(l => (
                  <li key={l.name}>
                    <a href={l.href} className="text-muted-foreground hover:text-white text-sm font-sans transition-colors flex items-center gap-2 group">
                      <span className="w-3 h-px bg-primary/40 group-hover:w-5 group-hover:bg-accent transition-all" />
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm tracking-widest uppercase mb-5 text-white/60">Contact Info</h4>
              <div className="space-y-4 text-sm text-muted-foreground font-sans">
                <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-primary shrink-0" />+92 311 9651402</p>
                <p className="flex items-start gap-3"><MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />Green Acres Town,<br />Mardan, Pakistan</p>
                <p className="flex items-center gap-3"><Clock className="w-4 h-4 text-primary shrink-0" />Mon–Sat, 9AM–6PM</p>
              </div>
              <a href="#contact" className="mt-6 block">
                <Button className="btn-shimmer text-white rounded-full px-6 h-10 text-sm font-bold glow-hover" data-testid="button-footer-inquiry">
                  Make an Inquiry
                </Button>
              </a>
            </div>
          </div>

          <div className="border-t border-white/6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground/50 font-sans">
              © 2024 BCA — Brilliant Coaching Academy & Spoken English. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/30 font-sans">Green Acres Town, Mardan, Pakistan</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
