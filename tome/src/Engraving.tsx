export function Engraving() {
  return <svg className="engraving" viewBox="0 0 320 168" fill="none" aria-hidden="true">
    <defs>
      <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 4 0" stroke="currentColor" strokeWidth=".55" /></pattern>
      <g id="leaf"><path d="m60 77 98-49 105 41-99 54z" fill="var(--arc-bg)" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="m72 77 87-43 90 35-86 47z" stroke="currentColor" strokeWidth=".65" /></g>
    </defs>
    <g stroke="currentColor" opacity=".32" strokeWidth=".7" strokeDasharray="2 4"><path d="M39 116 202 32m-88 103 158-83M68 49l171 67M158 14v131" /></g>
    <g strokeLinejoin="round"><path d="m57 101 100-51 108 42v7l-102 55-106-43z" fill="url(#hatch)" stroke="currentColor" />
      <use href="#leaf" y="24"/><use href="#leaf" y="19"/><use href="#leaf" y="14"/><use href="#leaf" y="3"/><use href="#leaf" y="-12"/></g>
    <g transform="matrix(1 -.51 1 .39 101 66)" stroke="var(--arc-accent)" strokeWidth="1.1">
      <path d="M38 3 44 25l18-14-10 21 25 3-26 6 12 15-21-9-5 23-5-23-21 12 13-20L0 34l24-4-10-17 17 12z" fill="var(--arc-accent)" />
      <circle cx="38" cy="35" r="25"/><circle cx="38" cy="35" r="28" strokeDasharray="1 3"/>
    </g>
    <g stroke="var(--arc-accent)" strokeWidth="1"><path d="M36 62h9m-4.5-4.5v9m228 65h9m-4.5-4.5v9m-6-90h6m-3-3v6" /></g>
  </svg>;
}
