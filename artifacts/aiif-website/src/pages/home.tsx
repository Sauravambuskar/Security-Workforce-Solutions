import { Link } from "wouter";
import { ArrowDown, BellRing, Cctv, CheckCircle2, ClipboardCheck, Cpu, FileCheck2, GraduationCap, Plus, RadioTower, ScanSearch, Search, ShieldCheck, UserCheck, Users, Wallet } from "lucide-react";
import { CTA, CtaBand, Reveal, useSeo } from "@/components/site";
import { images, industries, org, organizationSchema, pages, services, servicesSchema, type ServiceId } from "@/data/site";
import accessControlPhoto from "@/assets/generated/corporate-access-control.jpg";
import controlRoomPhoto from "@/assets/generated/security-control-room.jpg";
import nightPatrolPhoto from "@/assets/generated/security-night-patrol.jpg";
import teamBriefingPhoto from "@/assets/generated/security-team-briefing.jpg";

export const serviceIcons: Record<ServiceId, typeof ShieldCheck> = {
  "manned-guarding": ShieldCheck,
  surveillance: Cctv,
  investigation: Search,
  staffing: Users,
  payroll: Wallet,
  training: GraduationCap,
};

const method = [
  "Understand the site through a detailed operational assessment.",
  "Build post orders and a workforce plan around actual risks.",
  "Select, screen and brief the most suitable personnel.",
  "Deploy with a clear reporting and escalation structure.",
  "Supervise performance and maintain workforce continuity.",
];

const proofPoints = [
  { icon: ClipboardCheck, title: "Site-specific planning", text: "Every assignment starts with the premises, movement, risks, shifts and responsibilities." },
  { icon: UserCheck, title: "Briefed for the post", text: "Personnel are selected and prepared around the role they will perform, not a generic deployment." },
  { icon: RadioTower, title: "Clear escalation", text: "Defined reporting lines connect every post, supervisor and client point of contact." },
  { icon: CheckCircle2, title: "Continuity built in", text: "Attendance, supervision and replacement support help keep day-to-day operations covered." },
];

const proofStats = [
  { value: `${services.length}`, label: "Integrated services" },
  { value: `${industries.length}`, label: "Operating environments" },
  { value: "24/7", label: "Operational support" },
  { value: "One", label: "Accountable partner" },
];

const securityModel = [
  {
    icon: UserCheck,
    title: "People",
    text: "Screened personnel, site-specific briefings and supervisors who keep every post accountable.",
  },
  {
    icon: ClipboardCheck,
    title: "Process",
    text: "Written post orders, patrol routines, visitor controls and a defined escalation chain.",
  },
  {
    icon: Cpu,
    title: "Technology",
    text: "Surveillance and reporting tools that help teams observe, verify and coordinate a response.",
  },
];

const responsePath = [
  { icon: ScanSearch, title: "Assess", text: "Map assets, access points, movement and site-specific vulnerabilities." },
  { icon: ShieldCheck, title: "Protect", text: "Place the right posts, patrols and monitoring routines around the risk." },
  { icon: BellRing, title: "Respond", text: "Give every alert a clear owner, escalation route and response action." },
  { icon: FileCheck2, title: "Improve", text: "Review incidents, observations and changing site conditions regularly." },
];

const actionGallery = [
  {
    image: accessControlPhoto,
    title: "Access control",
    text: "Courteous visitor verification and entry records at a working corporate lobby.",
    className: "lg:col-span-7",
    imageClassName: "object-center",
  },
  {
    image: teamBriefingPhoto,
    title: "Pre-shift briefing",
    text: "Site duties, patrol areas and response responsibilities reviewed before deployment.",
    className: "lg:col-span-5",
    imageClassName: "object-center",
  },
  {
    image: controlRoomPhoto,
    title: "Control-room monitoring",
    text: "Real people reviewing live camera views and coordinating on-ground verification.",
    className: "lg:col-span-5",
    imageClassName: "object-center",
  },
  {
    image: nightPatrolPhoto,
    title: "After-hours patrol",
    text: "Routine perimeter checks documented by a two-person team after dark.",
    className: "lg:col-span-7",
    imageClassName: "object-center",
  },
];

export default function Home() {
  useSeo(pages.home, [organizationSchema, ...servicesSchema]);

  return (
    <>
      <section className="relative min-h-[620px] overflow-hidden bg-navy-deep text-white md:min-h-[720px]">
        <img src={images.headquartersTeam} alt="AIIF security team ready for deployment" width="1599" height="1066" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,24,38,.94)_0%,rgba(4,24,38,.76)_40%,rgba(4,24,38,.08)_78%)]" />
        <div className="relative mx-auto flex min-h-[620px] max-w-[1530px] items-end px-5 pb-16 sm:px-8 md:min-h-[720px] md:pb-20 lg:px-12">
          <div className="max-w-[660px]">
            <p className="text-sm font-semibold text-blue-300">Integrated Security & Workforce Solutions</p>
            <h1 className="mt-5 text-balance text-[2.25rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[4rem]">Security that keeps your world moving.</h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-7 text-white/80">AIIF brings trained guards, surveillance, investigation, housekeeping staff, payroll and professional training under one accountable team.</p>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <CTA href="/contact" testId="button-hero-enquire">Request a Proposal</CTA>
              <CTA href="/services" variant="light" testId="button-hero-services">Explore Our Services</CTA>
            </div>
            <a href="#about-aiif" className="mt-10 inline-flex items-center gap-3 text-sm font-semibold hover:text-blue-300">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-signal text-blue-300"><ArrowDown aria-hidden="true" className="h-4 w-4" /></span>
              Get to know AIIF
            </a>
          </div>
        </div>
      </section>

      <section aria-label="AIIF at a glance" className="border-b border-white/10 bg-navy-deep text-white">
        <dl className="mx-auto grid max-w-[1530px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-12">
          {proofStats.map((stat, index) => (
            <div key={stat.label} className={`flex min-h-32 flex-col justify-center border-white/15 py-6 sm:min-h-36 ${index % 2 === 0 ? "border-r pr-5" : "pl-5"} lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0`}>
              <dt className="order-2 mt-2 text-sm leading-5 text-white/60">{stat.label}</dt>
              <dd className="order-1 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="about-aiif" className="bg-[#f3f4f5] py-16 md:py-24">
        <div className="mx-auto max-w-[1530px] px-5 sm:px-8 lg:px-12">
          <Reveal><p className="section-label">About AIIF</p></Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal><h2 className="text-4xl font-normal leading-tight text-navy-deep md:text-5xl">A disciplined partner for people, premises and operations.</h2></Reveal>
              <Reveal delay={0.05}>
                <img src={images.facilityTeamBlack} alt="AIIF facility support personnel in uniform" width="1280" height="1920" loading="lazy" className="mt-8 aspect-[4/3] w-full object-cover object-top" />
              </Reveal>
            </div>
            <Reveal delay={0.08} className="flex flex-col justify-end">
              <p className="text-xl font-semibold text-navy-deep">{org.legalName}</p>
              <div className="mt-6 space-y-5 text-base leading-7 text-slate-600">
                <p>AIIF is an integrated Indian security and workforce company built around one practical idea: clients should not have to coordinate separate agencies for guarding, monitoring, staffing and workforce administration.</p>
                <p>We assess each site, select and brief personnel for the assignment, define responsibilities and maintain a clear escalation structure. This creates a service that is visible at the gate and accountable behind the scenes.</p>
                <p>Our security, investigation and education capabilities work together so clients receive a solution shaped around their real operating environment.</p>
              </div>
              <dl className="mt-8 grid gap-px bg-slate-300 sm:grid-cols-2">
                <div className="bg-white p-4"><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Incorporated</dt><dd className="mt-2 font-semibold text-navy-deep">{org.incorporatedOn}</dd></div>
                <div className="bg-white p-4"><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Registered</dt><dd className="mt-2 font-semibold text-navy-deep">Maharashtra</dd></div>
              </dl>
              <div className="mt-8"><CTA href="/about" variant="ghost" testId="button-home-about">About the Company</CTA></div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="aiif-in-action" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1530px] px-5 sm:px-8 lg:px-12">
          <Reveal><p className="section-label">AIIF in Action</p></Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-end">
            <Reveal><h2 className="max-w-2xl text-4xl font-normal leading-tight text-navy-deep md:text-5xl">Security work, shown as it really happens.</h2></Reveal>
            <Reveal delay={0.04}><p className="max-w-xl text-lg leading-7 text-slate-600">From a visitor arriving in the morning to a patrol after dark, dependable protection is built through ordinary actions performed carefully and consistently.</p></Reveal>
          </div>

          <div className="mt-12 grid gap-3 lg:grid-cols-12 lg:auto-rows-[390px]">
            {actionGallery.map((item, index) => (
              <Reveal key={item.title} delay={0.035 * index} className={`group relative min-h-[360px] overflow-hidden bg-navy-deep ${item.className}`}>
                <img src={item.image} alt={item.title} width="1280" height="1280" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025] ${item.imageClassName}`} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,38,.02)_35%,rgba(4,24,38,.9)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                  <div className="flex items-start gap-4 border-l-2 border-blue-300 pl-5">
                    <span className="mt-1 text-sm font-semibold text-blue-200">0{index + 1}</span>
                    <div>
                      <h3 className="text-2xl font-semibold">{item.title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">{item.text}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.08}>
            <div className="mt-10 flex flex-col gap-6 border-t border-slate-300 pt-8 md:flex-row md:items-center md:justify-between">
              <p className="max-w-3xl text-xl font-medium leading-8 text-navy-deep">The uniform may be the most visible part of the service. The planning, supervision and communication behind it are what keep the service dependable.</p>
              <CTA href="/industries" variant="ghost" testId="button-home-gallery-industries">See Industry Solutions</CTA>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="methodology" className="bg-[#edf2f7] py-16 md:py-24">
        <div className="mx-auto max-w-[1530px] px-5 sm:px-8 lg:px-12">
          <Reveal><p className="section-label">How We Get It Done</p></Reveal>
          <div className="mt-10 grid overflow-hidden lg:grid-cols-2">
            <Reveal>
              <img src={images.trainingTeam} alt="AIIF security personnel assembled for training" width="1599" height="1066" loading="lazy" className="h-full min-h-[420px] w-full object-cover" />
            </Reveal>
            <Reveal delay={0.06} className="bg-signal p-7 text-white sm:p-10 lg:p-14">
              <h2 className="text-3xl font-semibold">Our Methodology</h2>
              <p className="mt-4 max-w-lg leading-7 text-white/80">A reliable deployment begins with understanding the job before assigning the team.</p>
              <ul className="mt-9 space-y-5">
                {method.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-white/20 pb-4 text-sm font-semibold leading-6 last:border-b-0">
                    <Plus aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />{item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="security-model" className="overflow-hidden bg-[#e9eef4] py-16 md:py-24">
        <div className="mx-auto max-w-[1530px] px-5 sm:px-8 lg:px-12">
          <Reveal><p className="section-label">Integrated Security Model</p></Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,.78fr)_minmax(0,1.22fr)] lg:gap-16">
            <Reveal>
              <div className="lg:sticky lg:top-44">
                <h2 className="max-w-xl text-4xl font-normal leading-tight text-navy-deep md:text-5xl">Protection is more than a guard at the gate.</h2>
                <p className="mt-6 max-w-xl text-lg leading-7 text-slate-600">AIIF brings trained people, practical operating procedures and surveillance together. Each layer supports the others, helping teams detect concerns early, act with clarity and keep clients informed.</p>
                <div className="mt-8 border-l-2 border-signal pl-5">
                  <p className="font-semibold text-navy-deep">One team. One response structure.</p>
                  <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">From the first site walk-through to daily supervision, responsibility stays visible at every stage.</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="bg-navy-deep text-white">
                <div className="border-b border-white/15 px-6 py-5 sm:px-8">
                  <p className="flex items-center gap-3 text-sm font-semibold text-blue-200"><span className="h-2.5 w-2.5 rounded-full bg-signal" /> People, process and technology working together</p>
                </div>
                <div>
                  {securityModel.map((layer, index) => (
                    <article key={layer.title} className="grid gap-5 border-b border-white/15 px-6 py-7 last:border-b-0 sm:grid-cols-[4.5rem_1fr] sm:px-8 sm:py-8">
                      <div className="flex items-center gap-4 sm:block">
                        <span className="text-sm font-semibold text-white/40">0{index + 1}</span>
                        <layer.icon aria-hidden="true" className="h-7 w-7 text-blue-300 sm:mt-5" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold">{layer.title}</h3>
                        <p className="mt-3 max-w-xl leading-7 text-white/65">{layer.text}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 md:mt-20">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <h2 className="max-w-xl text-3xl font-semibold text-navy-deep md:text-4xl">From risk to readiness</h2>
                <p className="max-w-xl leading-7 text-slate-600">A continuous security cycle built around the real conditions of each site.</p>
              </div>
            </Reveal>
            <ol className="mt-8 grid border-l border-t border-slate-300 sm:grid-cols-2 lg:grid-cols-4">
              {responsePath.map((step, index) => (
                <Reveal key={step.title} delay={0.04 * index} className="h-full">
                  <li className="flex h-full min-h-64 flex-col border-b border-r border-slate-300 bg-white p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <step.icon aria-hidden="true" className="h-7 w-7 stroke-[1.6] text-signal" />
                      <span className="text-sm font-semibold text-slate-400">0{index + 1}</span>
                    </div>
                    <div className="mt-auto pt-12">
                      <h3 className="text-2xl font-semibold text-navy-deep">{step.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{step.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-white pb-16 md:pb-24">
        <div className="mx-auto max-w-[1530px] px-5 sm:px-8 lg:px-12">
          <Reveal><p className="section-label">Services We Offer</p></Reveal>
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            <div>
              <Reveal><h2 className="max-w-md text-4xl font-normal leading-tight text-navy-deep md:text-5xl">One alliance of experts at your service.</h2></Reveal>
            </div>
            <Reveal delay={0.04}><p className="max-w-xl text-lg leading-7 text-slate-600">Our integrated services combine trained personnel, technology, investigation and workforce support to match the operating needs of each client.</p></Reveal>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.id];
              const imageFocus = service.imageFocus === "top" ? "object-top" : "object-center";
              return (
                <Reveal key={service.id} delay={0.035 * index}>
                  <Link href={`/services?s=${service.id}`} data-testid={`card-service-${service.id}`} className="group block bg-navy-deep text-white">
                    <div className="relative overflow-hidden">
                      <img src={service.image} alt="" width="1024" height="1024" loading="lazy" className={`aspect-[16/9] w-full object-cover ${imageFocus} transition-transform duration-500 group-hover:scale-[1.025]`} />
                      <span className="absolute right-6 top-6 grid h-14 w-14 place-items-center rounded-full bg-white text-signal shadow-sm transition-colors group-hover:bg-signal group-hover:text-white">
                        <Plus aria-hidden="true" className="h-5 w-5" />
                      </span>
                    </div>
                    <div className="flex min-h-28 items-center gap-4 px-7 py-6">
                      <Icon aria-hidden="true" className="h-6 w-6 shrink-0 text-blue-300" />
                      <h3 className="text-2xl font-semibold">{service.name}</h3>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="why-aiif" className="overflow-hidden bg-navy-deep text-white">
        <div className="mx-auto grid max-w-[1530px] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <Reveal className="relative min-h-[430px] lg:min-h-[760px]">
            <img src={images.tacticalGuards} alt="AIIF security personnel ready for an operational briefing" width="1599" height="1066" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(38,57,77,.05),rgba(38,57,77,.5))]" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12">
              <p className="max-w-lg border-l-2 border-blue-300 pl-5 text-xl font-medium leading-8 text-white">Protection works best when the people on site and the systems behind them operate as one team.</p>
            </div>
          </Reveal>
          <div className="px-5 py-16 sm:px-8 md:py-20 lg:px-14 lg:py-24">
            <Reveal><p className="section-label section-kicker-light">Why AIIF</p></Reveal>
            <Reveal delay={0.03}>
              <h2 className="mt-8 max-w-2xl text-4xl font-semibold leading-tight md:text-5xl">Built for the realities of an active site.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-7 text-white/65">AIIF connects planning, deployment and supervision so each service has a clear purpose and an accountable owner.</p>
            </Reveal>
            <div className="mt-10 grid border-l border-t border-white/15 sm:grid-cols-2">
              {proofPoints.map((point, index) => (
                <Reveal key={point.title} delay={0.035 * index} className="h-full">
                  <article className="h-full min-h-56 border-b border-r border-white/15 p-6 sm:p-7">
                    <point.icon aria-hidden="true" className="h-8 w-8 stroke-[1.5] text-blue-300" />
                    <h3 className="mt-8 text-xl font-semibold">{point.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-white/60">{point.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="mt-9"><CTA href="/about" variant="light" testId="button-home-why-aiif">How AIIF Works</CTA></div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1530px] px-5 sm:px-8 lg:px-12">
          <Reveal><p className="section-label">Industries We Support</p></Reveal>
          <div className="mt-10 grid border-l border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Reveal key={industry.id}>
                <Link href={`/industries#${industry.id}`} className="group flex min-h-56 flex-col justify-between border-b border-r border-slate-200 p-7 hover:bg-[#f5f7fa]">
                  <h3 className="text-2xl font-semibold text-navy-deep">{industry.name}</h3>
                  <p className="mt-8 leading-6 text-slate-500">{industry.challenge}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
