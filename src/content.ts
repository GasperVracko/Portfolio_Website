/*
  Everything the site says is in this file.

  - A text with both languages is written as { en: '...', sl: '...' }.
  - A text that is the same in both languages is just '...'.
  - Text in [brackets] is a placeholder that still has to be filled in.
*/

export type Lang = 'en' | 'sl'
export type Text = string | Record<Lang, string>

export interface Job {
  years: Text
  company: Text
  role: Text
  about: Text
}

export interface Project {
  title: Text
  about: Text
  learned: Text
  /** Leave a url empty until the link exists. */
  links: { label: Text; url: string }[]
}

export interface SkillGroup {
  title: Text
  lines: Text[]
}

// ---------------------------------------------------------------- Home page

export const person = {
  name: 'Gašper Vračko',
  role: { en: 'Android developer', sl: 'Android razvijalec' },
  bio: {
    en: 'I build Android apps at Inova IT. Outside of work I make small games, like Blackjack, and I enjoy trying out other kinds of software too.',
    sl: 'V podjetju Inova IT razvijam aplikacije za Android. V prostem času delam manjše igre, na primer Blackjack, rad pa preizkusim tudi druge vrste programiranja.',
  },
} satisfies Record<string, Text>

// ---------------------------------------------------------------- Work
// Oldest job first. The last one is the current job and gets the yellow dot.

export const jobs: Job[] = [
  {
    years: { en: '[year] to [year]', sl: '[leto] do [leto]' },
    company: { en: '[First job]', sl: '[Prva služba]' },
    role: { en: '[Role]', sl: '[Vloga]' },
    about: { en: '[What you worked on.]', sl: '[Kaj si delal.]' },
  },
  {
    years: { en: '[year] to [year]', sl: '[leto] do [leto]' },
    company: { en: '[Next job]', sl: '[Naslednja služba]' },
    role: { en: '[Role]', sl: '[Vloga]' },
    about: { en: '[What you worked on.]', sl: '[Kaj si delal.]' },
  },
  {
    years: { en: '[year] to now', sl: '[leto] do danes' },
    company: 'Inova IT',
    role: { en: 'Android developer', sl: 'Android razvijalec' },
    about: {
      en: '[One sentence about the apps you work on.]',
      sl: '[En stavek o aplikacijah, ki jih razvijaš.]',
    },
  },
]

// ---------------------------------------------------------------- Projects

export const projects: Project[] = [
  {
    title: 'Blackjack',
    about: {
      en: 'A small card game made with libGDX.',
      sl: 'Manjša igra s kartami, narejena z libGDX.',
    },
    learned: {
      en: '[One sentence about what you learned from it.]',
      sl: '[En stavek o tem, kaj si se ob njej naučil.]',
    },
    links: [
      { label: { en: 'Try it', sl: 'Preizkusi' }, url: '' },
      { label: { en: 'See the code', sl: 'Poglej kodo' }, url: '' },
    ],
  },
]

// ---------------------------------------------------------------- Skills
// The two pages of the notebook.

export const skills: { left: SkillGroup[]; right: SkillGroup[] } = {
  left: [
    {
      title: 'Android',
      lines: [
        { en: '[Languages you write]', sl: '[Jeziki, v katerih pišeš]' },
        { en: '[Libraries you use]', sl: '[Knjižnice, ki jih uporabljaš]' },
        { en: '[Something you are good at]', sl: '[Nekaj, kar ti gre dobro]' },
      ],
    },
    {
      title: { en: 'Games', sl: 'Igre' },
      lines: ['libGDX'],
    },
  ],
  right: [
    {
      title: { en: 'Tools', sl: 'Orodja' },
      lines: [
        '[Git, Android Studio...]',
        { en: '[Anything else you use]', sl: '[Kar še uporabljaš]' },
      ],
    },
    {
      title: { en: 'Learning', sl: 'Učim se' },
      lines: [{ en: '[What you are curious about]', sl: '[Kaj te zanima]' }],
    },
  ],
}

// ---------------------------------------------------------------- Contact
// For the email, the url is 'mailto:' followed by the address.

export const contact = {
  email: { text: { en: '[your email]', sl: '[tvoj e-naslov]' }, url: '' },
  github: { text: { en: '[your GitHub]', sl: '[tvoj GitHub]' }, url: '' },
  linkedin: { text: { en: '[your LinkedIn]', sl: '[tvoj LinkedIn]' }, url: '' },

  askReach: { en: 'How can I reach you?', sl: 'Kako te dosežem?' },
  sayEmail: { en: 'Email is easiest:', sl: 'Najlažje po e-pošti:' },
  askCode: { en: 'Where can I see your code?', sl: 'Kje lahko vidim tvojo kodo?' },
  sayGithub: { en: 'It’s on GitHub:', sl: 'Na GitHubu:' },
  sayLinkedin: { en: 'I’m on LinkedIn too:', sl: 'Sem tudi na LinkedInu:' },
  send: { en: 'Write me an email', sl: 'Pošlji mi e-pošto' },
}

// ---------------------------------------------------------------- Labels

export const labels = {
  work: { en: 'Work', sl: 'Delo' },
  projects: { en: 'Projects', sl: 'Projekti' },
  skills: { en: 'Skills', sl: 'Znanja' },
  contact: { en: 'Contact', sl: 'Kontakt' },

  close: { en: 'Close', sl: 'Zapri' },
  toDark: { en: 'Dark mode', sl: 'Temni način' },
  toLight: { en: 'Light mode', sl: 'Svetli način' },

  // The language button is written in the language it switches to.
  otherLang: { en: 'SL', sl: 'EN' },
  toOtherLang: { en: 'Preklopi v slovenščino', sl: 'Switch to English' },
} satisfies Record<string, Text>
