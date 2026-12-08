
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart3, Building2, CheckCircle2, ChevronRight, ClipboardList,
  Cpu, Database, Eye, FileText, Layers, ListChecks, MapPin,
  ScanEye, ShieldCheck, Stethoscope, UserCog, UserPlus, Users,
} from 'lucide-react';

import { Button } from '../../components/ui';
import { LandingNav } from '../../components/landing/LandingNav';
import heroImage from '../../assets/hero.png';
import { cx } from '../../lib/format';
import {
  TextHoverEffect,
  FooterBackgroundGradient,
} from '../../components/ui/hover-footer';
import uviLogoFooter from '../../assets/uvi-logo-footer.jpg';

/*
  Landing page structure:
  Hero -> Features -> How It Works -> CTA -> Footer
*/

const reveal = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.62,
      ease: [0.25, 1, 0.5, 1] as const,
    },
  },
};

const revealStagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09 },
  },
};

function SectionHeader({
  label,
  title,
  lead,
  align = 'center',
}: {
  label: string;
  title: string;
  lead?: string;
  align?: 'center' | 'left';
}) {
  return (
    <motion.div
      variants={reveal}
      className={cx(
        'max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      )}
    >
      <p className="eyebrow">{label}</p>

      <h2 className="text-display-lg mt-4 text-[var(--color-ink)]">
        {title}
      </h2>

      {lead && (
        <p className="mt-5 text-lead-airy text-[var(--color-ink-muted-48)]">
          {lead}
        </p>
      )}
    </motion.div>
  );
}

const FEATURES = [
  {
    icon: Cpu,
    title: 'Three-Level Healthcare Workflow',
    desc: 'Technicians capture, ophthalmologists validate, and administrators monitor the entire screening network.',
  },
  {
    icon: Layers,
    title: 'Intelligent Capture Guidance',
    desc: 'Real-time voice and visual guidance helps technicians correct blur, glare, framing, and eyelid obstruction before capture.',
  },
  {
    icon: MapPin,
    title: 'Priority-Based Review',
    desc: 'Automatically prioritizes urgent and referable cases so ophthalmologists review the highest-risk patients first.',
  },
  {
    icon: Users,
    title: 'Clinical Context Reports',
    desc: 'Detailed, structured reports combine AI findings with patient history, helping ophthalmologists make faster, better-informed decisions.',
  },
];

const WORKFLOW = [
  {
    role: 'Technician',
    icon: ScanEye,
    summary: 'Capture and prepare high-quality retinal screening cases.',
    steps: [
      {
        icon: UserPlus,
        name: 'Register Patient',
        desc: 'Create a secure patient record with validated demographic information.',
      },
      {
        icon: Eye,
        name: 'Capture Retina',
        desc: 'Acquire left and right eye fundus images using the retinal camera.',
      },
      {
        icon: CheckCircle2,
        name: 'Quality Check',
        desc: 'Verify image quality before AI processing.',
      },
      {
        icon: Cpu,
        name: 'AI Analysis',
        desc: 'Generate explainable predictions with lesion localization.',
      },
      {
        icon: ClipboardList,
        name: 'Submit for Review',
        desc: 'Forward prioritized cases to the ophthalmologist.',
      },
    ],
  },
  {
    role: 'Ophthalmologist',
    icon: Stethoscope,
    summary: 'Validate AI predictions through explainable clinical review.',
    steps: [
      {
        icon: ListChecks,
        name: 'Priority Queue',
        desc: 'Review cases based on clinical urgency.',
      },
      {
        icon: Layers,
        name: 'View Evidence',
        desc: 'Inspect retinal images, heatmaps, and lesion explanations.',
      },
      {
        icon: ShieldCheck,
        name: 'Approve or Override',
        desc: 'Confirm or modify the AI assessment.',
      },
      {
        icon: FileText,
        name: 'Generate Report',
        desc: 'Produce the final verified clinical screening report.',
      },
    ],
  },
  {
    role: 'Administrator',
    icon: UserCog,
    summary: 'Monitor and manage the complete healthcare screening ecosystem.',
    steps: [
      {
        icon: BarChart3,
        name: 'National Analytics',
        desc: 'Monitor screenings from village to national level.',
      },
      {
        icon: Building2,
        name: 'District Capacity',
        desc: 'Track workload, throughput, and screening performance.',
      },
      {
        icon: Users,
        name: 'User Management',
        desc: 'Create and manage Technician, Reviewer, and Admin accounts.',
      },
      {
        icon: Database,
        name: 'System Health',
        desc: 'Monitor storage, synchronization, and operational status.',
      },
    ],
  },
];

export default function Landing() {
  const navigate = useNavigate();

  const startScreening = () => navigate('/login');

  const learnMore = () => {
    navigate('/clinical-evidence');
  };

  return (
    <div className="relative min-h-screen">
      <LandingNav onStartScreening={startScreening} />

      <main>
        {/* ── 1. Hero ─────────────────────────────────────────────── */}

        <section
          id="home"
          className="relative flex min-h-[90vh] w-full flex-col justify-end overflow-hidden bg-black"
        >
          <div className="absolute inset-0 z-0">
            <img
              src={heroImage}
              alt="RetinaGuard Platform"
              className="h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10"></div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-24 pt-32 sm:px-8 md:pb-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.62,
                ease: [0.25, 1, 0.5, 1],
              }}
              className="max-w-4xl"
            >
              <div className="mb-6 flex items-center gap-4">
                <span className="h-[2px] w-8 bg-white"></span>

                <p className="text-[14px] font-bold uppercase tracking-[1.5px] text-white">
                  AI-Powered Rural Healthcare
                </p>
              </div>

              <h1 className="mb-8 text-[40px] font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-[48px] md:text-[56px] lg:text-[64px]">
                Explainable AI for Diabetic Retinopathy Screening in India
              </h1>

              <p className="mb-12 max-w-2xl text-[16px] font-light leading-[1.5] text-[#e6e6e6] md:text-[18px]">
                A lightweight, clinician-assisted platform designed to improve
                early detection across India's healthcare ecosystem. Every
                prediction is backed by transparent lesion evidence.
              </p>

              <div className="flex flex-col items-start gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={startScreening}
                  className="inline-flex h-[48px] items-center justify-center rounded-none bg-white px-8 text-[14px] font-bold uppercase tracking-[1.5px] text-black transition-colors hover:bg-[#e6e6e6]"
                >
                  Start Screening
                </button>

                <button
                  type="button"
                  onClick={learnMore}
                  className="inline-flex h-[48px] items-center justify-center rounded-none border border-white bg-transparent px-8 text-[14px] font-bold uppercase tracking-[1.5px] text-white transition-colors hover:bg-white/10"
                >
                  Clinical Evidence
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── 2. Features ─────────────────────────────────────────── */}

        <motion.section
          id="features"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={revealStagger}
          className="mx-auto w-full max-w-7xl px-5 py-[var(--space-section)] sm:px-8"
        >
          <SectionHeader
            label="Why Unified Vision Intelligence"
            title="Built for Real-World Rural Screening"
            lead="A lightweight, explainable, and clinician-assisted platform designed to improve early diabetic retinopathy detection across India's healthcare ecosystem."
          />

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={reveal}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="h-full w-full p-8 border border-[var(--color-border)] bg-[var(--color-surface-sunken)] rounded-lg shadow-sm transition-shadow duration-300 hover:shadow-md cursor-pointer group"
              >
                <div className="group relative z-10 flex h-full flex-col pointer-events-none">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-surface-pearl)] text-[var(--color-ink)] transition-transform duration-[var(--duration-normal)] ease-[var(--ease-out-quart)] group-hover:scale-110">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>

                  <h3 className="mt-7 text-body-strong font-semibold text-[var(--color-ink)]">
                    {title}
                  </h3>

                  <p className="mt-3 text-body text-[var(--color-ink-muted-48)]">
                    {desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── 3. How It Works ─────────────────────────────────────── */}

        <motion.section
          id="how-it-works"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={revealStagger}
          className="mx-auto w-full max-w-7xl px-5 py-[var(--space-section)] sm:px-8"
        >
          <SectionHeader
            label="Role-Based Workflow"
            title="Three Connected Roles. One Intelligent Screening System."
          />

          <div className="mt-16 flex flex-col gap-6">
            {WORKFLOW.map(
              ({ role, icon: RoleIcon, summary, steps }, roleIndex) => (
                <motion.div
                  key={role}
                  variants={reveal}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex flex-col lg:flex-row bg-[var(--color-surface-pearl)] overflow-hidden w-full border border-[var(--color-border)] rounded-lg shadow-sm transition-shadow duration-300 hover:shadow-md cursor-pointer group"
                >
                  <div className="flex flex-col justify-center border-b border-[var(--color-hairline)] bg-[var(--color-canvas)] p-8 lg:w-1/4 lg:border-b-0 lg:border-r pointer-events-none">
                    <span className="mb-6 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--color-ink)] text-white">
                      <RoleIcon className="h-6 w-6" strokeWidth={1.5} />
                    </span>

                    <div>
                      <p className="eyebrow">Level {roleIndex + 1}</p>

                      <h3 className="mt-1.5 text-display-md font-semibold tracking-tight text-[var(--color-ink)]">
                        {role}
                      </h3>

                      <p className="mt-4 text-body text-[var(--color-ink-muted-48)]">
                        {summary}
                      </p>
                    </div>
                  </div>

                  <div className="relative grid flex-1 grid-cols-1 gap-8 p-8 sm:grid-cols-3 lg:w-3/4 pointer-events-none">
                    {steps.slice(0, 3).map(
                      ({ icon: StepIcon, name, desc }, i) => (
                        <div
                          key={name}
                          className="group/step relative flex min-w-0 flex-col"
                        >
                          {i < 2 && (
                            <>
                              <div className="absolute left-6 top-6 -z-10 hidden h-[1px] w-[calc(100%+2rem)] bg-[var(--color-hairline)] sm:block" />

                              <div className="absolute left-[100%] top-6 z-10 ml-4 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-[var(--color-surface-pearl)] text-[var(--color-ink-muted-48)] sm:flex">
                                <ChevronRight className="h-4 w-4" />
                              </div>

                              <div className="absolute bottom-[-2rem] left-6 h-8 w-[1px] bg-[var(--color-hairline)] sm:hidden" />
                            </>
                          )}

                          <div className="flex h-full min-w-0 flex-col">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-canvas-parchment)] text-[var(--color-ink-muted-48)] transition-colors duration-[var(--duration-fast)] group-hover/step:bg-[var(--color-primary)] group-hover/step:text-white">
                              <StepIcon
                                className="h-5 w-5"
                                strokeWidth={1.5}
                              />
                            </span>

                            <h4 className="mt-5 text-body-strong font-semibold text-[var(--color-ink)] transition-colors group-hover/step:text-[var(--color-primary)]">
                              {name}
                            </h4>

                            <p className="mt-2 text-caption text-[var(--color-ink-muted-48)]">
                              {desc}
                            </p>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </motion.div>
              )
            )}
          </div>
        </motion.section>

        {/* Our Team section completely removed */}

        {/* ── 4. Call to Action ───────────────────────────────────── */}

        <motion.section
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={revealStagger}
          className="mx-auto w-full max-w-7xl px-5 pb-[var(--space-section)] sm:px-8"
        >
          <motion.div
            variants={reveal}
            className="relative overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-navy-950)] px-8 py-20 text-center sm:px-16"
          >
            <div className="relative">
              <h2 className="text-display-lg mx-auto max-w-3xl text-white">
                Ready to Transform Rural Eye Care?
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-lead-airy text-white/70">
                Bringing intelligent eye care to every village through
                explainable AI and clinician-assisted diabetic retinopathy
                screening.
              </p>

              <div className="mt-10 flex justify-center">
                <Button
                  size="lg"
                  variant="primary"
                  onClick={startScreening}
                  className="border-white bg-white !text-[var(--color-brand-900)] hover:border-[var(--color-brand-100)] hover:bg-[var(--color-brand-100)] active:bg-[var(--color-brand-200)]"
                >
                  Explore RetinaGuard
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.section>
      </main>

      {/* ── 5. Footer ─────────────────────────────────────────────── */}

      <footer className="relative overflow-hidden border-t border-white/10 bg-black">
        <FooterBackgroundGradient />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-16 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8 pb-8">

            {/* 1. ABOUT UVI */}

            <div className="col-span-1 md:col-span-2">
              <div className="flex flex-col items-start gap-1">
                <img
                  src={uviLogoFooter}
                  alt="UVI Logo"
                  className="h-28 w-auto object-contain"
                />

                <span className="mt-1 font-display text-lg font-semibold tracking-widest text-white uppercase">
                  Unified Vision Intelligence
                </span>
              </div>

              <p className="mt-4 font-body text-base leading-relaxed text-neutral-400 max-w-sm">
                Diabetic Retinopathy is one of the leading causes of
                preventable blindness in India. Rural Primary Health Centres
                struggle to provide timely retinal screening. Our solution UVI
                provides the facility.
              </p>
            </div>

            {/* 2. QUICK LINKS */}

            <div className="pt-2">
              <h4 className="text-sm font-semibold tracking-widest text-white uppercase mb-5">
                QUICK LINKS
              </h4>

              <ul className="space-y-4">
                <li>
                  <a
                    href="#features"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('features')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-base text-neutral-400 hover:text-white transition-colors"
                  >
                    Features
                  </a>
                </li>

                <li>
                  <button
                    onClick={startScreening}
                    className="text-base text-neutral-400 hover:text-white transition-colors"
                  >
                    Start Screening
                  </button>
                </li>
              </ul>
            </div>

            {/* 3. CONTACT */}

            <div className="pt-2">
              <h4 className="text-sm font-semibold tracking-widest text-white uppercase mb-5">
                CONTACT
              </h4>

              <ul className="space-y-4">
                <li>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=unifiedvisionintelligence@gmail.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-base text-neutral-400 hover:text-white transition-colors"
                  >
                    unifiedvisionintelligence@gmail.com
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Interactive Footer Effect */}

        <div className="relative z-10 mt-2 mb-0 flex h-32 w-full items-center justify-center overflow-hidden sm:h-56 md:h-72 px-2 sm:px-4">
          <TextHoverEffect
            text="UNIFIED VISION INTELLIGENCE"
            className="z-20 w-full"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8">
          <p className="border-t border-white/10 pt-6 font-ui text-[14px] text-neutral-500">
            © 2026 UVI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
