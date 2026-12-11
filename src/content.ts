// The page copy, word for word from 06_presencia/sitio.md (v2) in the planning repo.
// Every design renders from here, so a copy change is made once.

export interface Link {
  text: string;
  href: string;
}

/** A run of text where some pieces are links. */
export type Rich = readonly (string | Link)[];

/** A contact link and the icon drawn beside it. */
export interface ContactLink extends Link {
  icon: "linkedin" | "github" | "mail";
}

export interface Item {
  name?: string;
  text: string;
  link?: Link;
}

export const meta = {
  title: "Galileo Cappella",
  description:
    "Innovation Manager at Iquall Networks. I turn new tech into proven solutions for telecom operations, and I'm building a computer from logic gates up.",
} as const;

export const hero = {
  name: "Galileo Cappella",
  tagline:
    "I turn new tech into proven solutions for telecom operations, and I'm building a computer from logic gates up.",
  links: [
    { text: "LinkedIn", href: "https://www.linkedin.com/in/galileocap/", icon: "linkedin" },
    { text: "GitHub", href: "https://github.com/GalileoCap", icon: "github" },
    { text: "Email", href: "mailto:hi@galileocap.me", icon: "mail" },
  ],
} as const satisfies { name: string; tagline: string; links: readonly ContactLink[] };

const smplLogiTalk = "https://youtu.be/HMDOOPk5Bfw";

export const work = {
  title: "Work",
  intro: [
    "Innovation Manager at ",
    { text: "Iquall Networks", href: "https://iquall.net" },
    ". I run the company's TM Forum Catalyst program: five projects in 2026 with partners such as Huawei, Oracle, Microsoft and Amdocs and Tier-1 operators such as Telefónica, Vodafone and Orange. I built or adapted Iquall's technical contribution for all of them; three won Catalyst Awards and one was a finalist. The work ranged from multi-vendor network discovery and network digital twins to evaluating AI agents before they touch a network, and I presented it at DTW Ignite 2026 in Copenhagen.",
  ],
  items: [
    {
      name: "Twinlab",
      text: "an open-source tool for reproducible network digital twins over Containerlab and netlab, with an MCP server for agents, designed and built by me at Iquall Networks.",
      link: { text: "IquallNetworks/twinlab", href: "https://github.com/IquallNetworks/twinlab" },
    },
    {
      name: "Safe changes on real networks",
      text: "an automated change is validated on a copy of the network and approved by a person before it runs.",
    },
  ],
} as const satisfies { title: string; intro: Rich; items: readonly Item[] };

export const projects = {
  title: "Projects",
  lead: {
    name: "A computer from logic gates up.",
    text: "A long-running project to design, simulate and eventually build a whole computer.",
  },
  items: [
    {
      name: "SmplLogi",
      text: "a logic simulator and HDL in Rust. An 8-bit micro-coded CPU modeled in it runs Fibonacci.",
      link: { text: "talk, in Spanish", href: smplLogiTalk },
    },
    { name: "CPU", text: "my own RISC-V-inspired ISA, with an emulator." },
    {
      name: "Language and OS",
      text: "my own systems language, and an x86_64 OS written in Rust and that language, which boots on real hardware.",
    },
  ],
  note: "Nearly all of the code is written by hand; AI helps with research, extra tests and refactors.",
} as const satisfies {
  title: string;
  lead: { name: string; text: string };
  items: readonly Item[];
  note: string;
};

export const talks = {
  title: "Talks",
  items: [
    { text: "DTW Ignite 2026, Copenhagen (TM Forum): main stage and all five Catalyst stands." },
    {
      text: "SmplLogi: a logic simulator and a CPU, from gates up (in Spanish).",
      link: { text: "video", href: smplLogiTalk },
    },
  ],
} as const satisfies { title: string; items: readonly Item[] };

export const footer = "Buenos Aires, Argentina.";
