import { Nav } from "./components/Nav";
import { LogoMark } from "./components/Logo";

const colours = [
  { name: "Deep Black", hex: "#040404", rgb: "4, 4, 4", cmyk: "0, 0, 0, 98", dark: true },
  { name: "Atmosphere Blue", hex: "#173559", rgb: "23, 53, 89", cmyk: "74, 40, 0, 65", dark: true },
  { name: "Sky Blue", hex: "#9ecde4", rgb: "158, 205, 228", cmyk: "31, 10, 0, 11", dark: false },
  { name: "Horizon Blue", hex: "#cfe1e9", rgb: "207, 225, 233", cmyk: "11, 3, 0, 9", dark: false },
  { name: "Stone", hex: "#f5f3f0", rgb: "245, 243, 240", cmyk: "0, 1, 2, 4", dark: false },
  { name: "Pure White", hex: "#ffffff", rgb: "255, 255, 255", cmyk: "0, 0, 0, 0", dark: false },
];

const typeScale = [
  { level: "H1 / 48px", sample: "Discover new frontiers", font: "Cormorant / 400", serif: true, size: "text-5xl" },
  { level: "H2 / 36px", sample: "Mineral exploration services", font: "Cormorant / 400", serif: true, size: "text-4xl" },
  { level: "H3 / 24px", sample: "Data compilation and analysis", font: "Cormorant / 600", serif: true, size: "text-2xl" },
  { level: "H4 / 18px", sample: "Map Design Services", font: "DM Sans / 700", serif: false, size: "text-lg font-bold" },
  { level: "Body / 16px", sample: "We collaborate with your leadership, technical, and IR teams to create visually appealing maps.", font: "DM Sans / 400", serif: false, size: "text-base" },
  { level: "Small / 14px", sample: "Supporting text for descriptions and metadata", font: "DM Sans / 400", serif: false, size: "text-sm" },
  { level: "Caption / 12px", sample: "Figure captions, footnotes, and legal text", font: "DM Sans / 400", serif: false, size: "text-xs" },
];

const dataColours = [
  { name: "Target Red", hex: "#c0392b" },
  { name: "Amber", hex: "#d4873f" },
  { name: "Gold", hex: "#e8c468" },
  { name: "Terracotta", hex: "#b5651d" },
  { name: "Olive", hex: "#6b7c3e" },
  { name: "Amethyst", hex: "#7a5c8a" },
  { name: "Sandstone", hex: "#8b7d6b" },
];

function SectionHeader({ num, label, title, desc }: { num: string; label: string; title: string; desc: string }) {
  return (
    <div className="mb-12">
      <p className="text-xs font-medium uppercase tracking-widest mb-2" style={{ color: "#9ecde4" }}>{num} — {label}</p>
      <h2 className="font-serif text-5xl font-normal leading-tight" style={{ color: "#040404" }}>{title}</h2>
      <p className="text-base mt-3 max-w-2xl" style={{ color: "#999" }}>{desc}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main className="max-w-[1440px] mx-auto w-full">

        {/* 01 - Identity */}
        <section id="identity" className="px-6 md:px-12 py-20 scroll-mt-16">
          <SectionHeader num="01" label="Brand Identity" title="Brand Identity" desc="Logos, colour palette, typography, and the visual foundation of Exploration Sites." />

          <div className="border-l-[3px] pl-5 mb-16 max-w-3xl" style={{ borderColor: "#173559" }}>
            <p className="font-serif text-xl italic leading-relaxed" style={{ color: "#173559" }}>
              Exploration Sites transforms complex geological data into investor-ready visual assets. We serve public and private exploration companies who need to communicate the value of their properties clearly, credibly, and fast.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="rounded-xl p-8" style={{ backgroundColor: "#f5f3f0" }}>
              <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#999" }}>Primary Logo</p>
              <div className="bg-white rounded-lg flex items-center justify-center gap-3 h-28 mb-4">
                <LogoMark className="w-6 h-6" />
                <span className="font-serif text-xl font-bold tracking-wider">Exploration Sites</span>
              </div>
              <p className="text-sm" style={{ color: "#777" }}>Use as the default logo. Ensure adequate clear space around the mark.</p>
            </div>
            <div className="rounded-xl p-8" style={{ backgroundColor: "#f5f3f0" }}>
              <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#999" }}>Secondary Logo</p>
              <div className="bg-white rounded-lg flex items-center justify-center gap-2 h-28 mb-4">
                <LogoMark className="w-8 h-8" />
                <span className="font-serif text-3xl font-bold">ES</span>
              </div>
              <p className="text-sm" style={{ color: "#777" }}>Use when horizontal space is limited.</p>
            </div>
            <div className="rounded-xl p-8" style={{ backgroundColor: "#f5f3f0" }}>
              <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#999" }}>Logomark</p>
              <div className="bg-white rounded-lg flex items-center justify-center h-28 mb-4">
                <LogoMark className="w-12 h-12" />
              </div>
              <p className="text-sm" style={{ color: "#777" }}>Tight spaces, favicons, and app icons.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="rounded-xl p-8" style={{ backgroundColor: "#040404" }}>
              <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#9ecde4" }}>On Dark Background</p>
              <div className="flex items-center justify-center gap-3 h-20">
                <LogoMark className="w-6 h-6" fill="#ffffff" />
                <span className="font-serif text-xl font-bold text-white tracking-wider">Exploration Sites</span>
              </div>
            </div>
            <div className="rounded-xl p-8" style={{ backgroundColor: "#173559" }}>
              <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#9ecde4" }}>On Atmosphere Blue</p>
              <div className="flex items-center justify-center gap-2 h-20">
                <LogoMark className="w-8 h-8" fill="#ffffff" />
                <span className="font-serif text-3xl font-bold text-white">ES</span>
              </div>
            </div>
            <div className="rounded-xl p-8" style={{ backgroundColor: "#9ecde4" }}>
              <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#173559" }}>On Sky Blue</p>
              <div className="flex items-center justify-center h-20">
                <LogoMark className="w-12 h-12" fill="#040404" />
              </div>
            </div>
          </div>

          <h3 className="font-serif text-2xl font-semibold mb-6">Colour Palette</h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
            {colours.map((c) => (
              <div key={c.hex} className="flex flex-col items-center gap-2">
                <div className="w-full h-16 rounded-lg" style={{ backgroundColor: c.hex, border: c.hex === "#ffffff" || c.hex === "#f5f3f0" ? "1px solid #ededed" : undefined }} />
                <span className="text-sm font-semibold">{c.name}</span>
                <span className="text-xs" style={{ color: "#999" }}>{c.hex}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl p-6" style={{ backgroundColor: "#f5f3f0" }}>
            <p className="text-sm font-bold mb-3">Colour Usage Ratio</p>
            <div className="flex h-10 rounded-lg overflow-hidden">
              <div className="bg-white flex items-center justify-center" style={{ width: "40%", border: "1px solid #ededed" }}><span className="text-[10px] font-semibold" style={{ color: "#999" }}>White 40%</span></div>
              <div className="flex items-center justify-center" style={{ width: "20%", backgroundColor: "#f5f3f0", border: "1px solid #ededed" }}><span className="text-[10px] font-semibold" style={{ color: "#999" }}>Stone 20%</span></div>
              <div className="flex items-center justify-center" style={{ width: "15%", backgroundColor: "#040404" }}><span className="text-[10px] font-semibold text-white">Black 15%</span></div>
              <div className="flex items-center justify-center" style={{ width: "12%", backgroundColor: "#173559" }}><span className="text-[10px] font-semibold text-white">Atmos. 12%</span></div>
              <div className="flex items-center justify-center" style={{ width: "8%", backgroundColor: "#9ecde4" }}><span className="text-[10px] font-semibold" style={{ color: "#173559" }}>Sky 8%</span></div>
              <div className="flex items-center justify-center" style={{ width: "5%", backgroundColor: "#cfe1e9" }}><span className="text-[9px] font-semibold" style={{ color: "#173559" }}>5%</span></div>
            </div>
            <p className="text-xs mt-3" style={{ color: "#999" }}>Backgrounds dominate. Colour is used surgically — Atmosphere Blue only on elements that carry brand authority.</p>
          </div>
        </section>

        <hr className="mx-6 md:mx-12" style={{ borderColor: "#cfe1e9" }} />

        {/* 02 - Logo Rules */}
        <section id="logo-rules" className="px-6 md:px-12 py-20 scroll-mt-16">
          <SectionHeader num="02" label="Logo Usage" title="Logo Usage Rules" desc="Maintain the integrity of our brand by following these guidelines." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-lg font-bold mb-2">Clear Space</h3>
              <p className="text-sm mb-6" style={{ color: "#777" }}>Always maintain minimum clear space equal to 1x the height of the logo mark.</p>
              <div className="rounded-xl p-10 flex items-center justify-center" style={{ backgroundColor: "#f5f3f0" }}>
                <div className="border-2 border-dashed rounded p-8 flex items-center gap-3" style={{ borderColor: "#9ecde4" }}>
                  <LogoMark className="w-7 h-7" />
                  <span className="font-serif text-xl font-bold tracking-wider">Exploration Sites</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2">Minimum Sizes</h3>
              <p className="text-sm mb-6" style={{ color: "#777" }}>Never reproduce the logo below these sizes.</p>
              <div className="rounded-xl p-10 flex items-end gap-10" style={{ backgroundColor: "#f5f3f0" }}>
                <div className="flex flex-col items-center gap-2">
                  <div className="flex items-center gap-1.5"><LogoMark className="w-4 h-4" /><span className="font-serif text-xs font-bold tracking-wider">Exploration Sites</span></div>
                  <span className="text-[10px]" style={{ color: "#999" }}>Digital: 120px wide</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <LogoMark className="w-5 h-5" />
                  <span className="text-[10px]" style={{ color: "#999" }}>Mark only: 20px</span>
                </div>
              </div>
            </div>
          </div>
          <h3 className="text-lg font-bold mb-4">Incorrect Usage</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Don't place on busy backgrounds", "Don't recolour the mark", "Don't use below minimum size", "Don't substitute the typeface"].map((label) => (
              <div key={label} className="bg-white border-2 rounded-xl p-6 flex flex-col items-center gap-3" style={{ borderColor: "#f0d0d0" }}>
                <div className="flex items-center gap-2 opacity-50">
                  <LogoMark className="w-5 h-5" fill={label.includes("recolour") ? "#e74c3c" : "#040404"} />
                  <span className={`text-sm font-bold ${label.includes("recolour") ? "text-red-500" : ""}`} style={{ fontFamily: label.includes("typeface") ? "Arial" : undefined }}>Exploration Sites</span>
                </div>
                <span className="text-[11px] font-medium text-center" style={{ color: "#c0392b" }}>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <hr className="mx-6 md:mx-12" style={{ borderColor: "#cfe1e9" }} />

        {/* 03 - Typography */}
        <section id="typography" className="px-6 md:px-12 py-20 scroll-mt-16">
          <SectionHeader num="03" label="Typography" title="Type Scale & Hierarchy" desc="A consistent type scale creates visual rhythm and helps users navigate content." />
          <div className="rounded-xl p-8 mb-12" style={{ backgroundColor: "#f5f3f0" }}>
            {typeScale.map((t, i) => (
              <div key={t.level} className={`flex items-baseline py-4 ${i < typeScale.length - 1 ? "border-b border-white" : ""}`}>
                <span className="text-xs w-28 shrink-0" style={{ color: "#999" }}>{t.level}</span>
                <span className={`flex-1 ${t.serif ? "font-serif" : "font-sans"} ${t.size}`}>{t.sample}</span>
                <span className="text-xs w-32 text-right shrink-0 hidden md:block" style={{ color: "#999" }}>{t.font}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-xl p-8" style={{ backgroundColor: "#f5f3f0" }}>
              <div className="flex justify-between mb-2"><span className="font-serif text-lg font-semibold">Cormorant Garamond</span><span className="text-xs" style={{ color: "#999" }}>Headings, Logo</span></div>
              <p className="font-serif text-8xl mt-4 mb-2">Aa</p>
              <p className="font-serif text-lg">Regular / 400</p>
              <p className="font-serif text-xs mt-4" style={{ color: "#999" }}>The quick brown fox jumps over the lazy dog</p>
            </div>
            <div className="rounded-xl p-8" style={{ backgroundColor: "#f5f3f0" }}>
              <div className="flex justify-between mb-2"><span className="text-lg font-semibold">DM Sans</span><span className="text-xs" style={{ color: "#999" }}>Body, Labels</span></div>
              <p className="text-8xl font-bold mt-4 mb-2">Aa</p>
              <p className="text-lg">Regular / 400</p>
              <p className="text-xs mt-4" style={{ color: "#999" }}>The quick brown fox jumps over the lazy dog</p>
            </div>
          </div>
        </section>

        <hr className="mx-6 md:mx-12" style={{ borderColor: "#cfe1e9" }} />

        {/* 04 - Photography */}
        <section id="photography" className="px-6 md:px-12 py-20 scroll-mt-16">
          <SectionHeader num="04" label="Imagery" title="Photography & Imagery" desc="Visual guidelines for photography, image treatments, and branded overlays." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { title: "Aerial & Satellite", desc: "Overhead views of properties and regional geology. High-resolution satellite or drone photography." },
              { title: "Field Photography", desc: "Geologists in the field, core samples, outcrops. Authentic, not staged. Natural lighting." },
              { title: "Technical Close-ups", desc: "Core trays, mineral samples, geological textures. Macro with sharp focus." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl p-8" style={{ backgroundColor: "#173559" }}>
                <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#9ecde4" }}>{item.title}</p>
                <div className="rounded-lg h-40 flex items-center justify-center mb-4" style={{ backgroundColor: "#0d2240" }}>
                  <span className="text-xs" style={{ color: "rgba(158,205,228,0.3)" }}>[ Image placeholder ]</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#cfe1e9" }}>{item.desc}</p>
              </div>
            ))}
          </div>
          <h3 className="text-lg font-bold mb-4">Image Treatments</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="rounded-xl h-36 flex items-end p-6 relative overflow-hidden" style={{ backgroundColor: "#173559" }}>
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(4,4,4,0.7), transparent)" }} />
                <span className="font-serif text-lg text-white relative z-10">Gradient overlay</span>
              </div>
              <p className="text-xs mt-2" style={{ color: "#999" }}>Dark gradient from bottom. For hero sections.</p>
            </div>
            <div>
              <div className="rounded-xl h-36 flex items-center justify-center p-6" style={{ backgroundColor: "rgba(23,53,89,0.85)" }}>
                <span className="font-serif text-lg text-white">Atmosphere Blue at 85%</span>
              </div>
              <p className="text-xs mt-2" style={{ color: "#999" }}>Full-bleed overlay. For presentation covers.</p>
            </div>
            <div>
              <div className="rounded-xl h-36 flex items-center justify-center p-6" style={{ backgroundColor: "#040404" }}>
                <span className="font-serif text-lg" style={{ color: "#9ecde4" }}>Deep Black + Sky Blue</span>
              </div>
              <p className="text-xs mt-2" style={{ color: "#999" }}>Dark background with accent text.</p>
            </div>
          </div>
        </section>

        <hr className="mx-6 md:mx-12" style={{ borderColor: "#cfe1e9" }} />

        {/* 05 - Data & Maps */}
        <section id="data-maps" className="px-6 md:px-12 py-20 scroll-mt-16">
          <SectionHeader num="05" label="Data Visualization" title="Data Visualization & Map Style" desc="Standards for maps, charts, and geological data presentation." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="rounded-xl p-8" style={{ backgroundColor: "#f5f3f0" }}>
              <h3 className="text-base font-bold mb-4">Map Typography</h3>
              {[["Map titles", "Cormorant Garamond 600, 18-24px"], ["Place labels", "DM Sans 500, 10-12px"], ["Coordinate labels", "DM Sans 400, 8-9px"], ["Legend text", "DM Sans 400, 9-10px"], ["Scale bar", "DM Sans 400, 8px"]].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2.5 border-b border-white last:border-0"><span className="text-sm">{k}</span><span className="text-sm" style={{ color: "#999" }}>{v}</span></div>
              ))}
            </div>
            <div className="rounded-xl p-8" style={{ backgroundColor: "#f5f3f0" }}>
              <h3 className="text-base font-bold mb-4">Data Layer Colours</h3>
              {[["#040404", "Outlines, borders, fault lines", "Deep Black"], ["#173559", "Primary data, geology boundaries", "Atmosphere Blue"], ["#9ecde4", "Water, secondary data, drill traces", "Sky Blue"], ["#cfe1e9", "Background fills, tinted areas", "Horizon Blue"], ["#c0392b", "Targets, anomalies, highlights", "Accent Red"]].map(([color, desc, name]) => (
                <div key={name} className="flex items-center gap-3 py-2.5 border-b border-white last:border-0">
                  <div className="w-6 h-6 rounded shrink-0" style={{ backgroundColor: color }} />
                  <span className="text-sm flex-1">{desc}</span><span className="text-xs" style={{ color: "#999" }}>{name}</span>
                </div>
              ))}
            </div>
          </div>
          <h3 className="text-lg font-bold mb-2">Extended Data Palette</h3>
          <p className="text-sm mb-6" style={{ color: "#777" }}>Warm tones for geological mapping. Use only in data visualization.</p>
          <div className="grid grid-cols-4 md:grid-cols-7 gap-4">
            {dataColours.map((c) => (
              <div key={c.hex} className="flex flex-col items-center gap-2">
                <div className="w-full h-16 rounded-lg" style={{ backgroundColor: c.hex }} />
                <span className="text-xs font-semibold">{c.name}</span>
                <span className="text-[10px]" style={{ color: "#999" }}>{c.hex}</span>
              </div>
            ))}
          </div>
        </section>

        <hr className="mx-6 md:mx-12" style={{ borderColor: "#cfe1e9" }} />

        {/* 06 - Applications */}
        <section id="applications" className="px-6 md:px-12 py-20 scroll-mt-16">
          <SectionHeader num="06" label="Applications" title="Digital & Business Applications" desc="How the brand system applies across web, social, presentations, and print." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="rounded-2xl p-8 flex flex-col justify-between h-52 shadow-sm" style={{ backgroundColor: "#f5f3f0" }}>
              <div className="flex items-center gap-2"><LogoMark className="w-4 h-4" /><span className="font-serif text-sm font-semibold">Exploration Sites</span></div>
              <div><p className="text-sm font-semibold">Dorian Greyson</p><p className="text-xs" style={{ color: "#777" }}>Founder & CEO</p></div>
            </div>
            <div className="rounded-2xl p-8 flex flex-col justify-between h-52 shadow-sm" style={{ backgroundColor: "#173559" }}>
              <LogoMark className="w-7 h-7" fill="#ffffff" />
              <div className="space-y-0.5"><p className="text-xs" style={{ color: "#9ecde4" }}>dorian@explorationsites.com</p><p className="text-xs" style={{ color: "#9ecde4" }}>explorationsites.com</p><p className="text-xs" style={{ color: "#9ecde4" }}>Vancouver, BC</p></div>
            </div>
          </div>
          <div className="rounded-2xl p-10 flex items-center justify-center gap-4 mb-12" style={{ backgroundColor: "#173559" }}>
            <LogoMark className="w-8 h-8" fill="#ffffff" />
            <div><p className="font-serif text-2xl text-white">Exploration Sites</p><p className="text-sm" style={{ color: "#9ecde4" }}>Maps, models, and presentations for the exploration industry</p></div>
          </div>
          <div className="rounded-2xl p-10 flex flex-col justify-between h-72 mb-12" style={{ backgroundColor: "#173559" }}>
            <div className="flex items-center gap-2"><LogoMark className="w-4 h-4" fill="#ffffff" /><span className="font-serif text-sm" style={{ color: "#9ecde4" }}>Exploration Sites</span></div>
            <div><p className="font-serif text-4xl text-white leading-tight">Yukon Gold Belt</p><p className="font-serif text-4xl text-white leading-tight">Technical Presentation</p><p className="text-sm mt-3" style={{ color: "#9ecde4" }}>Q2 2026 | Prepared for Investor Day</p></div>
          </div>
          <h3 className="text-lg font-bold mb-4">LinkedIn Post Templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[{ cat: "Before & After", title: "Project Showcase", desc: "Side-by-side showing original map vs. ES redesign. Tag the client.", bg: "#173559" }, { cat: "Process", title: "Behind the Map", desc: "Detail crop of a map. Explain one design decision. Short, visual.", bg: "#040404" }, { cat: "People", title: "Team Spotlight", desc: "Highlight a team member's expertise. Photo + 2 sentences.", bg: "#173559" }].map((t) => (
              <div key={t.title} className="rounded-xl overflow-hidden" style={{ backgroundColor: "#f5f3f0" }}>
                <div className="p-6 h-40 flex flex-col justify-end" style={{ backgroundColor: t.bg }}><p className="text-[10px] font-medium uppercase tracking-widest" style={{ color: "#9ecde4" }}>{t.cat}</p><p className="font-serif text-lg text-white mt-1">{t.title}</p></div>
                <div className="p-5"><p className="text-xs leading-relaxed" style={{ color: "#777" }}>{t.desc}</p></div>
              </div>
            ))}
          </div>
        </section>

        <hr className="mx-6 md:mx-12" style={{ borderColor: "#cfe1e9" }} />

        {/* 07 - Voice */}
        <section id="voice" className="px-6 md:px-12 py-20 scroll-mt-16">
          <SectionHeader num="07" label="Communication" title="Voice & Tone" desc="How Exploration Sites communicates across all touchpoints." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="rounded-xl p-8" style={{ backgroundColor: "#173559" }}>
              <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#9ecde4" }}>Our Voice</p>
              <p className="font-serif text-2xl text-white leading-snug mb-4">Expert but approachable. We explain, we don&apos;t lecture.</p>
              <p className="text-sm leading-relaxed" style={{ color: "#cfe1e9" }}>We speak with confidence about geological data and investor communications. But we never talk down to clients or hide behind jargon.</p>
            </div>
            <div className="rounded-xl p-8" style={{ backgroundColor: "#f5f3f0" }}>
              <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#173559" }}>Tone by Context</p>
              {[["Proposals & Quotes", "Confident and specific. Lead with the deliverable."], ["Website & Marketing", "Clear, minimal. Let the work speak."], ["Presentations", "Technical but visual. Annotated maps over bullets."], ["LinkedIn Posts", "Conversational. Show before/after."]].map(([title, desc]) => (
                <div key={title} className="py-3 border-b border-white last:border-0"><p className="text-sm font-bold">{title}</p><p className="text-sm" style={{ color: "#777" }}>{desc}</p></div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 border-l-[3px]" style={{ borderColor: "#173559" }}>
              <p className="text-sm font-bold mb-3" style={{ color: "#173559" }}>Words we use</p>
              <div className="flex flex-wrap gap-2">
                {["collaborate", "visualize", "publication-ready", "investor-grade", "high-resolution", "data-driven", "clear", "trusted"].map((w) => (
                  <span key={w} className="text-sm px-3 py-1.5 rounded-full" style={{ backgroundColor: "#f5f3f0" }}>{w}</span>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 border-l-[3px]" style={{ borderColor: "#c0392b" }}>
              <p className="text-sm font-bold mb-3" style={{ color: "#c0392b" }}>Words we avoid</p>
              <div className="flex flex-wrap gap-2">
                {["leverage", "synergy", "cutting-edge", "world-class", "revolutionary", "best-in-class", "solutions", "disrupt"].map((w) => (
                  <span key={w} className="text-sm px-3 py-1.5 rounded-full line-through" style={{ backgroundColor: "#f5f3f0", color: "#999" }}>{w}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <hr className="mx-6 md:mx-12" style={{ borderColor: "#cfe1e9" }} />

        {/* 08 - Deliverables */}
        <section id="deliverables" className="px-6 md:px-12 py-20 scroll-mt-16">
          <SectionHeader num="08" label="Templates" title="Client Deliverable Template" desc="Standard format for all map and presentation handoffs." />
          <div className="rounded-2xl overflow-hidden shadow-sm mb-12" style={{ backgroundColor: "#f5f3f0" }}>
            <div className="relative h-96 p-6">
              <div className="absolute top-6 left-6 bg-white/90 rounded p-4 shadow-sm">
                <p className="font-serif text-lg font-semibold">Sitka Gold Property</p>
                <p className="text-xs" style={{ color: "#777" }}>Regional Geological Map</p>
                <p className="text-[10px]" style={{ color: "#999" }}>Rev. 02 | April 2026 | NAD83 UTM Zone 8N</p>
              </div>
              <div className="absolute top-6 right-6 bg-white/90 rounded p-3 shadow-sm">
                <p className="text-[10px] font-bold mb-1">LEGEND</p>
                {[["#040404", "Fault line"], ["#173559", "Geology boundary"], ["#9ecde4", "Drill trace"], ["#c0392b", "Target zone"], ["#d4873f", "Mineralization"]].map(([c, l]) => (
                  <div key={l} className="flex items-center gap-1.5 mb-0.5"><div className="w-4 h-0.5 rounded" style={{ backgroundColor: c }} /><span className="text-[9px]" style={{ color: "#777" }}>{l}</span></div>
                ))}
              </div>
              <div className="absolute bottom-6 right-6 flex items-center gap-2"><span className="text-[8px]" style={{ color: "#777" }}>N ↑</span><div className="w-10 h-0.5" style={{ backgroundColor: "#040404" }} /><span className="text-[8px]" style={{ color: "#777" }}>500m</span></div>
            </div>
            <div className="h-8 flex items-center justify-between px-6" style={{ backgroundColor: "#173559" }}>
              <div className="flex items-center gap-1.5"><LogoMark className="w-3 h-3" fill="#ffffff" /><span className="text-[10px] text-white">Exploration Sites</span></div>
              <span className="text-[9px]" style={{ color: "#9ecde4" }}>explorationsites.com</span>
            </div>
          </div>
          <h3 className="text-lg font-bold mb-4">File Naming Convention</h3>
          <div className="rounded-xl p-8" style={{ backgroundColor: "#f5f3f0" }}>
            <p className="text-xs font-medium uppercase tracking-widest mb-2" style={{ color: "#999" }}>Pattern</p>
            <p className="text-base font-semibold bg-white px-4 py-3 rounded mb-6" style={{ color: "#173559" }}>ES_ClientName_PropertyName_MapType_v01.pdf</p>
            <p className="text-xs font-medium uppercase tracking-widest mb-2" style={{ color: "#999" }}>Examples</p>
            <div className="space-y-2 mb-6">
              {["ES_SitkaGold_YukonProperty_GeologicalMap_v02.pdf", "ES_NorthernCopper_HighlandZone_IsometricModel_v01.png", "ES_ArcticMining_InvestorDay_Presentation_v03.pptx"].map((f) => (
                <p key={f} className="text-sm bg-white px-4 py-2.5 rounded">{f}</p>
              ))}
            </div>
            <p className="text-xs font-medium uppercase tracking-widest mb-2" style={{ color: "#999" }}>Formats</p>
            <div className="flex gap-6 text-sm" style={{ color: "#777" }}>
              <span><strong style={{ color: "#040404" }}>Maps:</strong> PDF, PNG</span>
              <span><strong style={{ color: "#040404" }}>3D Models:</strong> PNG, MP4</span>
              <span><strong style={{ color: "#040404" }}>Decks:</strong> PPTX, PDF</span>
            </div>
          </div>
        </section>

        <footer className="px-6 md:px-12 py-12 mt-12" style={{ backgroundColor: "#173559" }}>
          <div className="max-w-[1440px] mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3"><LogoMark className="w-5 h-5" fill="#ffffff" /><span className="font-serif text-lg text-white">Exploration Sites</span></div>
            <p className="text-xs" style={{ color: "#9ecde4" }}>Brand Guidelines — Q2 2026</p>
          </div>
        </footer>
      </main>
    </>
  );
}
