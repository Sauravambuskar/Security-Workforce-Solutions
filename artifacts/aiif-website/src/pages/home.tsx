import { useRef, useState } from "react";
import { Link } from "wouter";
import { Cctv, GraduationCap, Pause, Play, Search, ShieldCheck, SkipBack, SkipForward, Users, Wallet } from "lucide-react";
import { CTA, CtaBand, useSeo } from "@/components/site";
import { images, industries, org, organizationSchema, pages, services, servicesSchema, type ServiceId } from "@/data/site";
import wideFilm from "@/assets/aiif-wide.mp4";
import mobileFilm from "@/assets/aiif-mobile.mp4";
import patrol from "@/assets/generated/security-night-patrol.jpg";
import access from "@/assets/generated/corporate-access-control.jpg";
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


const gallery = [
  [briefing, "Pre-shift briefing", "Supervisors review post assignments, visitor procedures and emergency contacts before each shift."],
  [access, "Visitor screening", "Guards check identification, confirm appointments and record arrivals at the entrance."],
  [patrol, "Night patrol", "Officers check gates and perimeter lighting, then report anything unusual to the control room."],
];

function Showcase() {
  const player = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [film] = useState(() => matchMedia("(max-width: 767px)").matches ? mobileFilm : wideFilm);
  const [auto] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  function skip(direction: number) {
    const video = player.current;
    if (!video || !Number.isFinite(video.duration)) return;
    const starts = [0, 3.52, 7.04, 10.56, 14.08];
    const index = starts.filter(t => t <= video.currentTime).length - 1;
    video.currentTime = starts[(index + direction + starts.length) % starts.length] + 0.52;
  }
  function toggle() {
    const video = player.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }
  return (
    <section className="showcase" aria-label="AIIF in action">
      {failed ? <img src={images.headquartersTeam} alt="AIIF team at headquarters" /> : <>
        <video ref={player} autoPlay={auto} muted loop playsInline preload={auto ? "auto" : "none"}
          poster={controlRoom} aria-label="AIIF security operations, from CCTV monitoring to guard briefings"
          onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} src={film} onError={() => setFailed(true)} />
        <div className="absolute bottom-5 right-5 flex gap-3 text-white">
          <button aria-label="Previous scene" onClick={() => skip(-1)}><SkipBack /></button>
          <button aria-label={playing ? "Pause video" : "Play video"} onClick={toggle}>{playing ? <Pause /> : <Play />}</button>
          <button aria-label="Next scene" onClick={() => skip(1)}><SkipForward /></button>
        </div>
      </>}
    </section>
  );
}

function MediaGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState(0);
  return (
    <section id="media">
      <h2 className="text-center">News <span>and Media</span></h2>
      <a className="block text-center text-sm font-bold uppercase text-signal" href={org.instagram} target="_blank" rel="noreferrer">View AIIF updates</a>
      <div className="mt-10 grid gap-7 md:grid-cols-3">
        {gallery.map(([photo,title,description],index) =>
          <article key={title}>
            <button className="group w-full cursor-zoom-in text-left" onClick={() => { select(index); dialog.current?.showModal(); }}>
              <img src={photo} alt="" className="aspect-video w-full object-cover" loading="lazy"/>
              <strong className="mt-5 block border-l-4 border-signal pl-3 text-lg text-navy group-hover:text-signal">{title}</strong>
            </button>
            <p className="mt-2">{description}</p>
          </article>)}
      </div>
      <dialog ref={dialog} className="m-auto w-[92vw] max-w-4xl backdrop:bg-black/80" aria-label="AIIF photo gallery">
        <img src={gallery[selected][0]} alt={gallery[selected][1]} className="max-h-[72svh] w-full object-contain bg-black"/>
        <div className="flex items-center justify-between gap-2 p-3 text-sm">
          <button onClick={() => select((selected + gallery.length - 1) % gallery.length)} aria-label="Previous image"><SkipBack /></button>
          <strong aria-live="polite">{gallery[selected][1]}</strong>
          <button onClick={() => select((selected + 1) % gallery.length)} aria-label="Next image"><SkipForward /></button>
          <button className="bg-signal px-3 py-2 text-white" onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </dialog>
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
        <section className="office-map" id="presence">
          <iframe loading="lazy" title="AIIF registered office in Bandra Kurla Complex" src="https://maps.google.com/maps?q=Platina+Tower+Bandra+Kurla+Complex+Mumbai&amp;z=15&amp;output=embed" />
          <div>
            <h2>Our <span>Presence</span></h2>
            <p>{org.registeredOffice}</p>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(org.registeredOffice)}`} target="_blank" rel="noreferrer" className="font-bold text-signal">Open in Google Maps</a>
          </div>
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
        <MediaGallery />
      </div>
      <CtaBand />
    </>
  );
}
