import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Cctv, GraduationCap, Pause, Play, Search, ShieldCheck, SkipBack, SkipForward, Users, Wallet } from "lucide-react";
import { CTA, CtaBand, useSeo } from "@/components/site";
import { images, industries, org, organizationSchema, pages, services, servicesSchema, type ServiceId } from "@/data/site";
import controlRoom from "@/assets/generated/security-control-room.jpg";
import briefing from "@/assets/generated/security-team-briefing.jpg";

export const serviceIcons: Record<ServiceId, typeof ShieldCheck> = {
  "manned-guarding": ShieldCheck,
  surveillance: Cctv,
  investigation: Search,
  staffing: Users,
  payroll: Wallet,
  training: GraduationCap,
};


const scenes = [
  [images.headquartersTeam, "AIIF security team at headquarters"],
  [controlRoom, "Security staff monitoring CCTV feeds"],
  [briefing, "Officers at a shift briefing"],
];

function Showcase() {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setSlide(i => (i + 1) % scenes.length), 6500);
    return () => clearInterval(timer);
  }, [playing]);
  function step(direction: number) {
    setPlaying(false);
    setSlide(i => (i + direction + scenes.length) % scenes.length);
  }
  return (
    <section className="showcase" aria-label="AIIF in action">
      {scenes.map(([src, alt], index) => (
        <img key={src} src={src} alt={alt} aria-hidden={index !== slide} fetchPriority={index ? "low" : "high"} />
      ))}
      <div className="absolute bottom-5 right-5 flex gap-3 text-white">
        <button aria-label="Previous photo" onClick={() => step(-1)}><SkipBack /></button>
        <button aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)}>{playing ? <Pause /> : <Play />}</button>
        <button aria-label="Next photo" onClick={() => step(1)}><SkipForward /></button>
      </div>
    </section>
  );
}

export default function Home() {
  useSeo(pages.home, [organizationSchema, ...servicesSchema]);
  return (
    <>
      <Showcase />
      <div className="company-home">
        <section id="about-aiif">
          <h1><span>AIIF</span> provides trained security guards, smart surveillance and workforce services for businesses and residential communities across India.</h1>
          <div className="feature">
            <div>
              <p>Alliance International Integrated Force Pvt Ltd is based in Mumbai. Our teams manage access at office entrances, patrol factory grounds and help residents and visitors move safely through busy gates.</p>
              <p>Before deployment, we review entry points, shift timings and site risks with you. Each officer receives written duties and a clear reporting process. Supervisors coordinate attendance, relief staff and incident response around the clock.</p>
              <CTA href="/about" variant="ghost" testId="about-link">Want to Know More</CTA>
            </div>
            <div className="framed"><img src={images.surveillance} alt="AIIF surveillance operations" loading="lazy" /></div>
          </div>
        </section>
        <section className="text-center">
          <h2>Our <span>Business Lines</span></h2>
          <p className="mx-auto max-w-2xl">Explore our security, facility staffing and training services for your site.</p>
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {services.filter(s => ["manned-guarding","staffing","training"].includes(s.id)).map(service =>
              <Link key={service.id} href={`/services?s=${service.id}`} className="business">
                <img src={service.image} alt="" loading="lazy" />
                {service.name}
              </Link>
            )}
          </div>
        </section>
        <section className="feature">
          <h2 className="lg:text-[55px]">AIIF Facts<br/><span>and Figures</span></h2>
          <dl className="grid grid-cols-2 gap-6">
            {[["Services",services.length],["Industries",industries.length],["Support","24/7"],["Incorporated","2026"]].map(([key,value]) =>
              <div key={key}><dt className="uppercase">{key}</dt><dd className="text-3xl font-black text-signal">{value}</dd></div>)}
          </dl>
        </section>
        <section className="career" id="careers">
          <img src={images.corporateOfficers} alt="AIIF officers" loading="lazy" />
          <div className="relative bg-white px-8 py-16 shadow-lg">
            <h2>Career <span>Opportunities</span></h2>
            <p>Interested in joining AIIF? Find current openings and eligibility details on our official Instagram page.</p>
            <a className="inline-block bg-signal px-6 py-2 text-sm font-bold text-white uppercase" href={org.instagram} target="_blank" rel="noreferrer">Join Now</a>
          </div>
          <img src={images.trainingTeam} alt="AIIF training team" loading="lazy" />
        </section>
        <section className="feature">
          <div className="framed"><img src={images.tacticalGuards} alt="Security team on duty" loading="lazy" /></div>
          <div>
            <h2>Security <span>Technology</span></h2>
            <p>When a camera flags movement after hours, the control room checks the feed and alerts the guard on duty. The guard inspects the area and reports back so the supervisor can escalate the incident or close the alert.</p>
            <CTA href="/services?s=surveillance" variant="ghost" testId="surveillance-link">Want to Know More</CTA>
          </div>
        </section>
        <section>
          <h2 className="text-center">Industries <span>We Serve</span></h2>
          <Link href="/industries" className="block text-center text-sm font-bold uppercase text-signal">View all industries</Link>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {industries.slice(0,3).map(i => <article key={i.id}><h3 className="font-bold text-navy">{i.name}</h3><p>{i.approach}</p></article>)}
          </div>
        </section>
      </div>
      <CtaBand />
    </>
  );
}
