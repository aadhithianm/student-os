import Link from "next/link";
import {
  ArrowRight,
  Brain,
  CheckSquare,
  Layers,
  Briefcase,
  Sparkles,
} from "lucide-react";
import { buttonVariants } from "@/ui/components/button";
import { cn } from "@/core/lib/utils";
import * as motion from "framer-motion/client";

// NOTE: update these once the Stage 2 route restructure lands
// (dashboard moves from `/` to `/dashboard`).
const SIGNUP_HREF = "/signup";
const LOGIN_HREF = "/login";

const FEATURES = [
  {
    icon: Brain,
    title: "Knowledge Graph",
    description:
      "Connect notes across subjects. See how concepts interlink and surface the prerequisite gaps before exams.",
  },
  {
    icon: CheckSquare,
    title: "Task Management",
    description:
      "Deadline-aware task board linked to your courses. Never lose track of an assignment or lab report.",
  },
  {
    icon: Layers,
    title: "Spaced Repetition",
    description:
      "AI-generated flashcards with the SM-2 algorithm — review only what you're about to forget.",
  },
  {
    icon: Briefcase,
    title: "Career Tracker",
    description:
      "Track applications linked to real projects and skills, so your placement prep starts on day one.",
  },
] as const;

const STEPS = [
  {
    step: "01",
    title: "Add your courses",
    description:
      "Set up this term in under a minute — courses, credits, and a color to tell them apart at a glance.",
  },
  {
    step: "02",
    title: "Capture as you learn",
    description:
      "Notes, quick captures, and lecture summaries land in one inbox instead of six different apps.",
  },
  {
    step: "03",
    title: "Stay ahead automatically",
    description:
      "Student OS surfaces what's due, what's fading from memory, and what to review before it's urgent.",
  },
] as const;

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Ambient glow — the one deliberate atmospheric touch on an otherwise quiet page */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]"
      />

      {/* Header */}
      <header className="relative z-10 border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20">
              S
            </div>
            <span className="whitespace-nowrap text-sm font-semibold tracking-tight text-foreground">
              Student OS
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-foreground">
              How it works
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href={LOGIN_HREF}
              className="hidden whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline"
            >
              Sign in
            </Link>
            <Link
              href={SIGNUP_HREF}
              className={cn(
                buttonVariants({ size: "sm" }),
                "whitespace-nowrap px-3 sm:px-4"
              )}
            >
              <span className="sm:hidden">Get started</span>
              <span className="hidden sm:inline">Get started free</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 px-6 pt-20 pb-16 md:pt-28 md:pb-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
          >
            <Sparkles className="h-3 w-3" />
            Now in early access
          </motion.div>

          <h1 className="text-[2rem] leading-[1.15] font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Your college career,
            <br />
            <span className="bg-gradient-to-r from-primary to-[#8B5CF6] bg-clip-text text-transparent">
              in one workspace.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
            Student OS connects your courses, notes, tasks, flashcards, and job
            search into a single AI-powered system — so you can focus on
            learning, not juggling apps.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={SIGNUP_HREF}
              className={cn(buttonVariants({ size: "lg" }), "h-11 gap-2 px-6 text-sm")}
            >
              Get started — it's free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={LOGIN_HREF}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 px-6 text-sm"
              )}
            >
              Sign in to your account
            </Link>
          </div>
        </div>

        {/* Product preview — the hero's thesis. Swap for a real dashboard
            screenshot once Stage 4 gives the app real data to show. */}
        <div className="mx-auto mt-16 max-w-4xl">
          <div className="rounded-2xl border border-border/60 bg-card/60 p-2 shadow-2xl shadow-black/40 backdrop-blur-sm">
            <div className="rounded-xl border border-border/60 bg-background/80 p-6 md:p-8">
              <div className="mb-6 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/60" />
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-lg border border-border/60 bg-card p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Today
                  </p>
                  <p className="mt-2 text-sm font-medium text-foreground">
                    Data Structures — 9:00 AM
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Physics Lab report due tonight
                  </p>
                </div>
                <div className="rounded-lg border border-border/60 bg-card p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Due for review
                  </p>
                  <p className="mt-2 text-sm font-medium text-foreground">
                    12 flashcards
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Graph traversal, OS scheduling
                  </p>
                </div>
                <div className="rounded-lg border border-border/60 bg-card p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Career
                  </p>
                  <p className="mt-2 text-sm font-medium text-foreground">
                    3 applications
                  </p>
                  <p className="text-sm text-muted-foreground">
                    2 in interview stage
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Features */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        id="features" 
        className="relative z-10 px-6 py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground"
          >
            Everything a student needs
          </motion.p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-border/60 bg-card/40 p-6 transition-colors hover:border-border"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* How it works — a real 3-step sequence, so numbering earns its place */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        id="how-it-works" 
        className="relative z-10 px-6 py-20 md:py-28"
      >
        <div className="mx-auto max-w-4xl text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            How it works
          </motion.h2>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { step: "01", title: "Add Courses", desc: "Create your term and link all your courses." },
              { step: "02", title: "Input Data", desc: "Log sessions, notes, tasks, and flashcards." },
              { step: "03", title: "Track Progress", desc: "Use the dashboard to monitor your academic life." },
            ].map(({ step, title, desc }, i) => (
              <motion.div 
                key={step} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-primary/20 bg-primary/5 text-lg font-bold text-primary">
                  {step}
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                {/* Arrow connecting steps on desktop */}
                {step !== "03" && (
                  <div className="absolute top-7 left-[60%] hidden w-full -translate-y-1/2 md:block">
                    <div className="h-[1px] w-full bg-gradient-to-r from-primary/30 to-transparent" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Final CTA */}
      <section className="relative z-10 px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-3xl rounded-3xl border border-border/60 bg-card/40 px-8 py-14 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Ready to stop juggling apps?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground md:text-base">
            Set up your first term in under a minute. Free while in early access.
          </p>
          <Link
            href={SIGNUP_HREF}
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-6 h-11 gap-2 px-6 text-sm"
            )}
          >
            Get started — it's free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/60 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Student OS. Built to help students ship their best work.</p>
          <a
            href="mailto:feedback@studentos.app"
            className="transition-colors hover:text-foreground"
          >
            Send feedback
          </a>
        </div>
      </footer>
    </div>
  );
}