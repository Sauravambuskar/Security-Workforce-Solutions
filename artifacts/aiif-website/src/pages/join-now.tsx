import { useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Copy, Instagram } from "lucide-react";
import { Link } from "wouter";
import { useSeo } from "@/components/site";
import { images, org, organizationSchema, pages } from "@/data/site";

const roles = [
  { name: "Security guard", photo: images.corporateOfficers, duties: "Check visitors, patrol the premises and report incidents." },
  { name: "CCTV operator", photo: images.surveillance, duties: "Monitor camera feeds and coordinate with officers on site." },
  { name: "Housekeeping staff", photo: images.facilityTeamGrey, duties: "Keep work areas, entrances and shared spaces clean and ready for use." },
];

const field = "mt-2 block w-full border border-slate-300 bg-white px-3 py-3 font-normal text-navy";
const action = "inline-flex min-h-12 items-center justify-center gap-3 bg-signal px-6 py-3 font-bold text-white hover:bg-navy cursor-pointer";

export default function JoinNow() {
  useSeo(pages.join, [organizationSchema]);
  const [role, setRole] = useState(roles[0]);
  const [draft, setDraft] = useState("");
  const [notice, setNotice] = useState("");
  const preview = useRef<HTMLTextAreaElement>(null);
  const firstField = useRef<HTMLInputElement>(null);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const experience = data.get("experience");
    const background = experience === "New to this role"
      ? "I am new to this role."
      : `My experience in this role is ${experience}.`;
    setDraft(`Hello AIIF, my name is ${String(data.get("name")).trim()}. I am interested in working as a ${role.name.toLowerCase()} in ${String(data.get("city")).trim()}. ${background} Are there any openings nearby? Please share the eligibility requirements and how to apply. Thank you.`);
    setNotice("");
    requestAnimationFrame(() => preview.current?.focus());
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(draft);
      setNotice("Copied. Paste your message into an Instagram chat with @aiifofficial.");
    } catch {
      preview.current?.select();
      setNotice("Select Copy on your device, then paste the message in Instagram.");
    }
  }

  return (
    <section className="mx-auto grid w-[90%] max-w-[1110px] items-start gap-8 py-8 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div>
        <Link href="/" className="inline-flex items-center gap-2 text-sm hover:text-signal"><ArrowLeft size={16}/> Home</Link>
        <h1 className="mt-5 text-4xl font-black text-navy sm:text-5xl">Join <span className="text-signal">AIIF</span></h1>
        <p className="mt-4 text-lg leading-7">Interested in working with us? Ask the team about openings and eligibility in your city.</p>
        <div className="framed mt-7 hidden lg:block">
          <img src={role.photo} alt={role.name} className="object-top" />
        </div>
        <p className="mt-5 hidden leading-7 lg:block"><strong className="text-navy">{role.name}</strong><br/>{role.duties}</p>
      </div>
      <div className="border-t-4 border-signal bg-neutral-50 p-5 sm:p-9">
        <form hidden={!!draft} onSubmit={prepare} className="space-y-5">
          <h2 className="text-2xl font-bold text-navy">Ask about a job</h2>
          <label className="block font-semibold">Role of interest
            <select className={field} value={role.name} onChange={e => setRole(roles[e.target.selectedIndex])}>
              {roles.map(item => <option key={item.name}>{item.name}</option>)}
            </select>
          </label>
          <p className="text-sm lg:hidden">{role.duties}</p>
          <label className="block font-semibold">Full name
            <input ref={firstField} name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80} className={field} />
          </label>
          <label className="block font-semibold">Preferred city
            <input name="city" required pattern=".*\S.*" maxLength={80} className={field} />
          </label>
          <label className="block font-semibold">Experience in this role
            <select className={field} name="experience" required defaultValue="">
              <option value="" disabled>Select experience</option>
              {["New to this role", "less than 1 year", "1?3 years", "4?6 years", "more than 6 years"].map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
          <p className="text-sm leading-6">Review your message here, then send it yourself on Instagram. AIIF only receives it after you send it there.</p>
          <button className={action}>Preview message <ArrowRight size={18}/></button>
        </form>
        {draft && <div className="space-y-5">
          <h2 className="text-2xl font-bold text-navy">Your enquiry</h2>
          <textarea aria-label="Your message" ref={preview} className={field} rows={8} readOnly value={draft}/>
          <p>Copy the message, open @{org.handle} and choose <strong>Message</strong> to paste and send it.</p>
          <div className="flex flex-wrap gap-3">
            <button className={action} onClick={copyMessage}><Copy size={18}/> Copy message</button>
            <a className="inline-flex items-center gap-2 border border-navy px-4 py-3 font-semibold text-navy hover:text-signal" href={org.instagram} target="_blank" rel="noreferrer"><Instagram size={18}/> Open Instagram</a>
          </div>
          <p role="status" className="text-sm">{notice}</p>
          <button className="flex cursor-pointer items-center gap-2 font-semibold text-signal" onClick={() => {
            setDraft("");
            requestAnimationFrame(() => firstField.current?.focus());
          }}><ArrowLeft size={16}/> Edit details</button>
        </div>}
      </div>
    </section>
  );
}
