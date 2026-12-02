import { useEffect } from "react";
import { Link, useSearch } from "wouter";
import { Building2, Cctv, Check, ClipboardCheck, FileText, Flame, PackageCheck, Plus, RadioTower, ShieldCheck, Users } from "lucide-react";
import { CTA, CtaBand, PageHero, Reveal, useSeo } from "@/components/site";
import { images, organizationSchema, pages, services, servicesSchema, type ServiceId } from "@/data/site";
import { serviceIcons } from "@/pages/home";
import aiifLogo from "@/assets/aiif-logo-hq.png";

const securityCoverage = [
  {
    icon: ShieldCheck,
    title: "Access & perimeter control",
    text: "Gate posts, credential checks, boundary patrols and clear control of restricted areas.",
  },
  {
    icon: Users,
    title: "Visitor & vehicle movement",
    text: "Entry registers, delivery coordination and movement checks shaped around the premises.",
  },
  {
    icon: Cctv,
    title: "Surveillance coordination",
    text: "Camera observations connected to an on-ground team that can verify and respond.",
  },
  {
    icon: PackageCheck,
    title: "Material movement",
    text: "Inward and outward checks carried out against the client's authorised process.",
  },
  {
    icon: RadioTower,
    title: "Incident escalation",
    text: "A defined route for raising an alert, informing stakeholders and coordinating action.",
  },
  {
    icon: Flame,
    title: "Emergency readiness",
    text: "Site briefings for alarms, assembly points, evacuation support and first-response duties.",
  },
];

const deploymentControls = [
  { title: "Written site instructions", text: "Post duties, timings, prohibited actions and reporting contacts are documented before deployment." },
  { title: "Shift handover discipline", text: "Open observations and important site updates move from one shift to the next." },
  { title: "Supervisory checks", text: "Guard posts, registers, appearance and readiness are reviewed against the agreed assignment." },
  { title: "Attendance continuity", text: "Attendance visibility and replacement planning help reduce uncovered posts." },
  { title: "Incident documentation", text: "Events are recorded with the facts, action taken and the people informed." },
];

const trainingTracks = [
  "Conduct, grooming and communication",
  "Access control and visitor handling",
  "Observation, patrolling and reporting",
  "Fire alarm and evacuation awareness",
  "Crowd, conflict and emergency response basics",
  "Site-specific duties before taking post",
];

const serviceFaqs = [
  {
    question: "How is the security requirement for a site decided?",
    answer: "We begin with the premises, operating hours, entry points, movement patterns, sensitive areas and the responsibilities expected at each post. The proposed team and duty structure are then built around that assessment.",
  },
  {
    question: "Can guards and surveillance work as one service?",
    answer: "Yes. A combined plan can link camera monitoring with guard posts, patrol routes and an escalation contact so an observation on screen leads to a clear on-site action.",
  },
  {
    question: "What happens after personnel are deployed?",
    answer: "The service continues through attendance oversight, shift handovers, supervisory checks, incident review and periodic updates to post instructions when site conditions change.",
  },
  {
    question: "Can the training be customised for our premises?",
    answer: "Yes. Site-specific briefings can cover your access rules, visitor process, restricted zones, emergency contacts, alarm procedure and reporting format.",
  },
  {
    question: "What information is useful for a proposal?",
    answer: "Share the site type, location, operating hours, number of entry points, approximate footfall, current concerns and the services you need. AIIF can refine the scope after a site discussion.",
  },
];

function SurveillanceArtwork() {
  return (
    <figure className="relative mx-auto aspect-[4/5] max-h-[760px] overflow-hidden bg-navy-deep text-white">
      <img src={images.surveillance} alt="AIIF surveillance control room monitoring" width="1024" height="1024" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,18,35,.15)_0%,rgba(3,18,35,.12)_38%,rgba(3,18,35,.92)_100%)]" />
      <div className="absolute inset-x-4 top-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-white/15 bg-navy-deep/75 px-4 py-3 text-[0.58rem] font-semibold uppercase tracking-[0.16em] backdrop-blur-sm sm:inset-x-6 sm:top-6 sm:text-xs">
        <span className="h-2 w-2 rounded-full bg-signal" />
        <span>24/7 Surveillance</span><span className="text-white/40">•</span><span>Control Room Monitoring</span><span className="hidden text-white/40 sm:inline">•</span><span className="hidden sm:inline">Professional Protection</span>
      </div>
      <img src={aiifLogo} alt="" width="1598" height="788" className="absolute right-[10%] top-[54%] w-24 rounded-sm bg-white/95 p-2 shadow-sm sm:w-32" />
      <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
        <p className="flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-white/80 sm:text-xs"><span className="h-px w-12 bg-signal" /> AIIF Security Solutions</p>
        <h3 className="mt-5 max-w-sm text-[2.4rem] font-semibold uppercase leading-[0.88] sm:text-6xl"><span className="block">Trusted</span><span className="block font-light">Protection</span><span className="block">Every Day</span></h3>
        <p className="mt-6 max-w-md text-sm leading-6 text-white/75 sm:text-base">Licensed security personnel, advanced surveillance systems and round-the-clock monitoring for corporate and residential safety.</p>
      </figcaption>
    </figure>
  );
}

export default function Services() {
  useSeo(pages.services, [organizationSchema, ...servicesSchema]);
  const search = useSearch();
  const requested = new URLSearchParams(search).get("s") as ServiceId | null;
  const active = services.find((service) => service.id === requested) ?? services[0];

  useEffect(() => {
    if (requested) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("service-detail")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  }, [requested]);

  return (
    <>
      <PageHero eyebrow="Our Services" title={<>Expert support for every part of the operation.</>} intro="AIIF combines security personnel, technology, investigation, workforce support and training in one integrated service model." image={images.tacticalGuards} imageFocus="top" />

      <section id="page-content" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1530px] px-5 sm:px-8 lg:px-12">
          <Reveal><p className="section-label">Services We Offer</p></Reveal>
          <div className="mt-9 grid gap-8 md:grid-cols-2">
            <Reveal><h2 className="max-w-md text-4xl font-normal leading-tight text-navy-deep md:text-5xl">An alliance of experts at your service.</h2></Reveal>
            <Reveal delay={0.04}><p className="max-w-xl text-lg leading-7 text-slate-600">Select a service to review its scope, delivery method and the sites it is designed to support.</p></Reveal>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.id];
              const selected = active.id === service.id;
              const imageFocus = service.imageFocus === "top" ? "object-top" : "object-center";
              return (
                <Reveal key={service.id} delay={0.035 * index}>
                  <Link href={`/services?s=${service.id}#service-detail`} data-testid={`card-service-${service.id}`} aria-current={selected ? "page" : undefined} className={`group block text-white ${selected ? "bg-signal" : "bg-navy-deep"}`}>
                    <div className="relative overflow-hidden">
                      <img src={service.image} alt="" width="1024" height="1024" loading="lazy" className={`aspect-[16/9] w-full object-cover ${imageFocus} transition-transform duration-500 group-hover:scale-[1.025]`} />
                      <span className={`absolute right-6 top-6 grid h-14 w-14 place-items-center rounded-full bg-white shadow-sm ${selected ? "text-navy" : "text-signal"}`}><Plus aria-hidden="true" className="h-5 w-5" /></span>
                    </div>
                    <div className="flex min-h-28 items-center gap-4 px-7 py-6">
                      <Icon aria-hidden="true" className="h-6 w-6 shrink-0 text-blue-200" />
                      <h3 className="text-2xl font-semibold">{service.name}</h3>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="service-detail" className="bg-[#f3f4f5] py-16 md:py-24" aria-live="polite">
        <div className="mx-auto max-w-[1530px] px-5 sm:px-8 lg:px-12">
          <p className="section-label">Selected Service</p>
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <img src={active.image} alt={active.name} width="1254" height="1254" className={`aspect-[4/3] w-full object-cover ${active.imageFocus === "top" ? "object-top" : "object-center"}`} />
            </div>
            <article>
              <p className="text-sm font-semibold text-signal">Service {active.code}</p>
              <h2 className="mt-4 text-4xl font-semibold text-navy-deep md:text-5xl" data-testid="text-service-name">{active.name}</h2>
              <p className="mt-6 text-lg leading-7 text-slate-600">{active.summary}</p>
              <h3 className="mt-9 text-xl font-semibold text-navy-deep">Scope of Work</h3>
              <ul className="mt-4 space-y-3">
                {active.scope.map((item) => <li key={item} className="flex gap-3 text-slate-600"><Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-signal" /><span>{item}</span></li>)}
              </ul>
              <h3 className="mt-9 text-xl font-semibold text-navy-deep">Suited For</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {active.suitedFor.map((item) => <span key={item} className="inline-flex items-center gap-2 bg-white px-3 py-2 text-sm font-medium text-navy"><Building2 aria-hidden="true" className="h-4 w-4" />{item}</span>)}
              </div>
              <div className="mt-9"><CTA href={`/contact?service=${active.id}`} testId="button-service-enquire">Enquire About This Service</CTA></div>
            </article>
          </div>

          <div className="mt-16">
            <p className="section-label">How We Deliver</p>
            <ol className="mt-8 grid gap-px bg-slate-300 sm:grid-cols-2 lg:grid-cols-4">
              {active.process.map((step, index) => (
                <li key={step.step} className="bg-white p-6">
                  <span className="text-sm font-semibold text-signal">0{index + 1}</span>
                  <h3 className="mt-5 text-xl font-semibold text-navy-deep">{step.step}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="security-coverage" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1530px] px-5 sm:px-8 lg:px-12">
          <Reveal><p className="section-label">Comprehensive Security Coverage</p></Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-end">
            <Reveal><h2 className="max-w-2xl text-4xl font-normal leading-tight text-navy-deep md:text-5xl">The details that turn guarding into a security programme.</h2></Reveal>
            <Reveal delay={0.04}><p className="max-w-xl text-lg leading-7 text-slate-600">A deployment can combine physical presence, site procedures and monitoring support. The exact scope is selected after understanding the risks and daily movement at your premises.</p></Reveal>
          </div>

          <div className="mt-12 grid border-l border-t border-slate-200 md:grid-cols-2 xl:grid-cols-3">
            {securityCoverage.map((item, index) => (
              <Reveal key={item.title} delay={0.025 * index} className="h-full">
                <article className="flex h-full min-h-64 flex-col border-b border-r border-slate-200 p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <item.icon aria-hidden="true" className="h-8 w-8 stroke-[1.5] text-signal" />
                    <span className="text-sm font-semibold text-slate-400">0{index + 1}</span>
                  </div>
                  <div className="mt-auto pt-12">
                    <h3 className="text-2xl font-semibold text-navy-deep">{item.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="deployment-controls" className="overflow-hidden bg-navy-deep text-white">
        <div className="mx-auto grid max-w-[1530px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]">
          <div className="px-5 py-16 sm:px-8 md:py-20 lg:px-12 lg:py-24">
            <Reveal><p className="section-label section-kicker-light">Control Behind the Deployment</p></Reveal>
            <Reveal delay={0.03}>
              <h2 className="mt-9 max-w-2xl text-4xl font-semibold leading-tight md:text-5xl">Visible at the post. Accountable behind the scenes.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-7 text-white/65">Reliable security depends on the routines that surround every shift. These controls create a shared operating standard for the guard, supervisor and client contact.</p>
            </Reveal>
            <div className="mt-10 border-t border-white/15">
              {deploymentControls.map((control, index) => (
                <Reveal key={control.title} delay={0.025 * index}>
                  <article className="grid gap-3 border-b border-white/15 py-6 sm:grid-cols-[3rem_0.8fr_1.2fr] sm:gap-5">
                    <span className="text-sm font-semibold text-blue-300">0{index + 1}</span>
                    <h3 className="text-lg font-semibold">{control.title}</h3>
                    <p className="text-sm leading-6 text-white/60">{control.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="relative min-h-[620px] lg:min-h-full">
            <img src={images.trainingTeam} alt="AIIF personnel assembled for operational training" width="1599" height="1066" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,38,.08)_15%,rgba(4,24,38,.92)_100%)]" />
            <Reveal className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12">
              <div className="border-l-2 border-blue-300 pl-5">
                <p className="text-sm font-semibold text-blue-200">Training continues on site</p>
                <h3 className="mt-3 max-w-xl text-3xl font-semibold">Brief, practise, deploy and refresh.</h3>
                <p className="mt-4 max-w-xl leading-7 text-white/70">Induction builds the foundation. Site briefings and refreshers keep duties relevant to the actual environment.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="training-readiness" className="bg-[#edf2f7] py-16 md:py-24">
        <div className="mx-auto max-w-[1530px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <Reveal><p className="section-label">Training & Readiness</p></Reveal>
              <Reveal delay={0.03}>
                <h2 className="mt-9 text-4xl font-normal leading-tight text-navy-deep md:text-5xl">Prepared for the post, not just placed at the post.</h2>
                <p className="mt-6 text-lg leading-7 text-slate-600">Training focuses on the behaviours and actions personnel need during an ordinary shift and when conditions suddenly change.</p>
              </Reveal>
            </div>
            <Reveal delay={0.06}>
              <ul className="grid border-l border-t border-slate-300 sm:grid-cols-2">
                {trainingTracks.map((track) => (
                  <li key={track} className="flex min-h-28 items-start gap-4 border-b border-r border-slate-300 bg-white p-5 sm:p-6">
                    <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-signal" />
                    <span className="font-semibold leading-6 text-navy-deep">{track}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex items-start gap-4 border-l-2 border-signal pl-5">
                <ClipboardCheck aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-signal" />
                <p className="max-w-2xl leading-7 text-slate-600">The training plan can be aligned with the client's site instructions, emergency contacts and reporting expectations.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="security-faqs" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1530px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)] lg:gap-20">
            <Reveal>
              <p className="section-label">Security Service FAQs</p>
              <h2 className="mt-9 text-4xl font-normal leading-tight text-navy-deep md:text-5xl">Useful answers before we assess your site.</h2>
              <div className="mt-8"><CTA href="/contact" testId="button-services-faq-contact">Discuss Your Requirement</CTA></div>
            </Reveal>
            <div className="border-t border-slate-300">
              {serviceFaqs.map((faq, index) => (
                <Reveal key={faq.question} delay={0.025 * index}>
                  <details className="group border-b border-slate-300">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold text-navy-deep [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <Plus aria-hidden="true" className="h-5 w-5 shrink-0 text-signal transition-transform group-open:rotate-45" />
                    </summary>
                    <div className="flex gap-4 pb-7 pr-10 text-slate-600">
                      <FileText aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-signal" />
                      <p className="max-w-3xl leading-7">{faq.answer}</p>
                    </div>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
