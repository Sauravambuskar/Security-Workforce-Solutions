import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, ChevronDown, Search, Clock3, Instagram, Menu, X } from "lucide-react";
import { org, services, type PageMeta } from "@/data/site";
import aiifLogo from "@/assets/aiif-logo-hq.png";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Company" },
  { href: "/services", label: "Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/join-now", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

function setMeta(attr: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function useSeo(meta: PageMeta, jsonLd: object[]) {
  const ld = JSON.stringify(jsonLd);
  useEffect(() => {
    document.title = meta.title;
    setMeta("name", "description", meta.description);
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", window.location.origin + meta.path);
    setMeta("name", "twitter:title", meta.title);
    setMeta("name", "twitter:description", meta.description);
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.page = "1";
    script.text = ld;
    document.head.appendChild(script);
    return () => script.remove();
  }, [meta.title, meta.description, meta.path, ld]);
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  void delay;
  return <div className={className}>{children}</div>;
}

export function Logo({ compact = false, light = false }: { compact?: boolean; light?: boolean; size?: number }) {
  return (
    <span className={`inline-flex items-center ${light ? "bg-white px-4 py-2.5" : ""}`} translate="no">
      <img
        src={aiifLogo}
        alt="AIIF"
        width="1598"
        height="788"
        fetchPriority="high"
        decoding="sync"
        className={`w-auto shrink-0 object-contain ${compact ? "h-11 sm:h-12 lg:h-14" : "h-14 sm:h-16 lg:h-[4.5rem]"}`}
      />
    </span>
  );
}

export function CTA({ href, children, variant = "primary", testId }: { href: string; children: ReactNode; variant?: "primary" | "navy" | "ghost" | "light"; testId: string }) {
  const styles = {
    primary: "bg-signal text-white hover:bg-navy",
    navy: "bg-navy text-white hover:bg-navy-deep",
    ghost: "border border-navy/60 text-signal hover:border-navy hover:bg-navy hover:text-white",
    light: "border border-white/65 text-white hover:bg-white hover:text-navy-deep",
  }[variant];
  return (
    <Link href={href} data-testid={testId} className={`group inline-flex uppercase min-h-12 items-center justify-center gap-3 px-6 py-3 text-sm font-semibold transition-[background-color,color,border-color] ${styles}`}>
      {children}

    </Link>
  );
}

function Header() {
  const [location] = useLocation();
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const results = [...NAV, {href:"/#presence",label:"Our Presence"}, {href:"/#media",label:"News and Media"}, ...services.map(s => ({ label:s.name, href:`/services?s=${s.id}` }))].filter(item => item.label.toLowerCase().includes(query.trim().toLowerCase()));
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); setSearch(false); }, [location]);
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const focusable = () => Array.from(drawerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    const first = focusable()[0];
    first?.focus();
    const handleDrawerKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };
    window.addEventListener("keydown", handleDrawerKeys);
    return () => window.removeEventListener("keydown", handleDrawerKeys);
  }, [open]);

  return (
    <header className="relative z-50 bg-white" onKeyDown={e => { if (e.key === "Escape") setSearch(false); }}>
      <div className="top-strip">
        <strong>AIIF <span className="text-red-400">Mumbai</span></strong>
        <Clock3 size={17} /> 24/7 Operational Support
        <a href={org.instagram} aria-label="AIIF on Instagram"><Instagram size={18}/></a>
      </div>
      <div className="masthead">
        <Link href="/" data-testid="link-logo" aria-label="AIIF home" className="flex items-center gap-2">
          <Logo />
          <span className="brand-text">Alliance International<br/>Integrated Force<br/>Pvt Ltd</span>
        </Link>
        <nav className="ml-auto hidden items-center lg:flex" aria-label="Primary navigation">
          {NAV.map(item => {
            const links = item.href === "/services" ? services.map(s => ({href:`/services?s=${s.id}`,label:s.name}))
              : item.href === "/about" ? [{href:"/about",label:"About AIIF"},{href:"/#presence",label:"Our Presence"},{href:"/#media",label:"News and Media"}] : [];
            return <div key={item.href} className="nav-item">
              <Link href={item.href} aria-current={location === item.href ? "page" : undefined}>{item.label}{links.length > 0 && <ChevronDown size={14}/>}</Link>
              {links.length > 0 && <div>{links.map(link => <a href={link.href} key={link.href}>{link.label}</a>)}</div>}
            </div>;
          })}
        </nav>
        <button className="ml-auto p-2 lg:ml-2" aria-label="Search site" aria-expanded={search} onClick={() => setSearch(!search)}>{search ? <X/> : <Search/>}</button>
        {search && <div className="absolute inset-x-0 top-full mx-auto max-w-xl bg-white p-5 shadow-xl">
          <input autoFocus aria-label="Search pages and services" className="w-full border p-3" placeholder="Search pages and services" value={query} onChange={e => setQuery(e.target.value)} />
          <div className="max-h-[50vh] overflow-auto">{results.map(item => <a className="block py-2 hover:text-signal" key={item.href} href={item.href}>{item.label}</a>)}
          {!results.length && <p className="py-3">No matching pages or services.</p>}</div>
        </div>}
        <button ref={menuButtonRef} type="button" onClick={() => {setSearch(false); setOpen(!open)}} className="grid h-12 w-12 shrink-0 place-items-center border border-slate-300 text-navy lg:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div ref={drawerRef} id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Navigation menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mobile-drawer fixed inset-x-0 bottom-0 top-[118px] overflow-y-auto bg-white lg:hidden">
            <nav onClick={e => { if ((e.target as Element).closest("a")) setOpen(false); }} className="px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5" aria-label="Mobile navigation">
              {NAV.map((item) => (
                <a key={item.href} href={item.href} className={`flex min-h-14 items-center justify-between border-b border-slate-200 text-xl font-medium ${location === item.href ? "text-signal" : "text-navy-deep"}`}>
                  {item.label}<ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              ))}
              <a className="block py-3" href="/#presence">Our Presence</a>
              <a className="block py-3" href="/#media">News and Media</a>
              <p className="mt-8 text-xs font-semibold text-signal">Services</p>
              <div className="mt-2 grid gap-1">
                {services.map((service) => <Link key={service.id} href={`/services?s=${service.id}`} className="py-2 text-sm text-slate-600 hover:text-navy">{service.name}</Link>)}
              </div>
              <div className="mt-8"><CTA href="/contact" testId="button-mobile-quote">Request a Proposal</CTA></div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#272727] text-white/75">
      <div className="mx-auto max-w-[1206px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h2 className="font-semibold text-white">About AIIF</h2>
            <p className="mt-6 max-w-sm text-sm leading-6">Integrated security, investigation, workforce, payroll and training support for organisations across India.</p>

            <p className="mt-6 flex items-center gap-2 text-sm text-white"><Clock3 aria-hidden="true" className="h-4 w-4 text-signal" /> 24/7 operational support</p>
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white">Useful Links</h2>
            <ul className="mt-5 space-y-3 text-sm">{NAV.map((item) => <li key={item.href}><a href={item.href} className="hover:text-white">{item.label}</a></li>)}</ul>
          </div>
          <div className="lg:col-span-4">
            <h2 className="text-sm font-semibold text-white">Our Solutions</h2>
            <ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2">{services.map((service) => <li key={service.id}><Link href={`/services?s=${service.id}`} className="hover:text-white">{service.name}</Link></li>)}</ul>
          </div>
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">Contact Details</h2>
            <a href="/#presence" className="mt-5 block text-sm leading-6 hover:text-white">{org.registeredOffice}</a>
            <a href={org.instagram} target="_blank" rel="noreferrer" className="mt-5 flex items-center gap-2 text-sm hover:text-white"><Instagram aria-hidden="true" className="h-4 w-4" /> @{org.handle}</a>
            <div className="mt-7"><CTA href="/contact" variant="light" testId="button-footer-contact">Get in Touch</CTA></div>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/45 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {org.legalName}</span>
          <span>Security · Investigation · Education</span>
        </div>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  useEffect(() => {
    function scrollToSection() {
      const id = window.location.hash.slice(1);
      if (id) document.getElementById(id)?.scrollIntoView();
      else if (!window.location.search) window.scrollTo({ top: 0 });
    }
    scrollToSection();
    window.addEventListener("hashchange", scrollToSection);
    return () => window.removeEventListener("hashchange", scrollToSection);
  }, [location]);
  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:bg-navy focus:px-4 focus:py-3 focus:text-white">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <aside className="side-links" aria-label="Quick links">
        {location !== "/join-now" && <Link href="/join-now">
          <span className="lg:hidden">Join Now</span>
          <span className="hidden lg:inline">Career Opportunities</span>
        </Link>}
        <Link href="/contact">
          <span className="lg:hidden">Contact Us</span>
          <span className="hidden lg:inline">Get In Touch Now</span>
        </Link>
      </aside>
      <Footer />
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, image, imageFocus = "center" }: { eyebrow: string; title: ReactNode; intro: string; image: string; imageFocus?: "center" | "top" }) {
  return (
    <section className="relative min-h-[520px] overflow-hidden bg-navy-deep text-white md:min-h-[620px]">
      <img src={image} alt="" width="1536" height="1024" fetchPriority="high" className={`absolute inset-0 h-full w-full object-cover ${imageFocus === "top" ? "object-top" : "object-center"}`} />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(22,22,22,.92)_0%,rgba(22,22,22,.72)_42%,rgba(22,22,22,.1)_78%)]" />
      <div className="relative mx-auto flex min-h-[520px] max-w-[1206px] items-end px-5 pb-16 sm:px-8 md:min-h-[620px] md:pb-20 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-white">{eyebrow}</p>
          <h1 className="mt-5 text-balance text-[2.5rem] font-semibold leading-[1.02] md:text-7xl">{title}</h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-7 text-white/80">{intro}</p>
          <a href="#page-content" className="mt-8 inline-flex items-center gap-3 text-sm font-semibold hover:text-signal"><span className="grid h-9 w-9 place-items-center rounded-full border border-white text-white"><ArrowDown aria-hidden="true" className="h-4 w-4" /></span> Explore this page</a>
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-signal text-white">
      <div className="mx-auto flex max-w-[1150px] flex-wrap items-center justify-center gap-6 px-5 py-6 md:justify-between">
        <p className="font-bold">Security, surveillance and workforce services across India</p>
        <CTA href="/contact" variant="light" testId="button-band-enquire">Get in Touch</CTA>
      </div>
    </section>
  );
}
