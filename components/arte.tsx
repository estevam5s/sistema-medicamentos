export const Marca = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="8" fill="#111"/><g transform="rotate(-38 24 24)"><path d="M9 24a8 8 0 0 1 8-8h7v16h-7a8 8 0 0 1-8-8Z" fill="#FFC82C"/><path d="M24 16h7a8 8 0 0 1 0 16h-7Z" fill="#fff"/><path d="M31 20v8M27 24h8" stroke="#00584A" strokeWidth="2.6"/></g></svg>
);
export const Tracos = ({ cor = "#FF4F0A" }: { cor?: string }) => (
  <svg className="tr" viewBox="0 0 600 600" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 330C120 200 330 60 620 -20M-20 640C160 460 400 330 620 280" fill="none" stroke={cor} strokeWidth="26"/></svg>
);
export const Voltas = () => (
  <svg className="tr" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#FF4F0A" strokeWidth="9"><path d="M140-20c10 210 40 380 120 560M-20 190C140 60 330 130 372 540"/><path d="M1160-20c90 130 190 220 300 260M1200 540c70-190 150-330 260-440"/></g></svg>
);
export function Capa() {
  return (
    <svg viewBox="0 0 560 620" role="img" aria-label="Receita médica, caixa de remédio e cartela de comprimidos">
      <defs><clipPath id="arco"><path d="M40 620V280C40 126 146 20 280 20s240 106 240 260v340Z"/></clipPath></defs>
      <path d="M40 620V280C40 126 146 20 280 20s240 106 240 260v340Z" fill="#FFC82C"/>
      <g clipPath="url(#arco)"><path d="M20 420C120 250 330 130 560 60M20 690C190 520 370 420 580 380" fill="none" stroke="#FF5A0A" strokeWidth="24"/></g>
      <g transform="rotate(-6 250 330)">
        <path d="M118 150h236l44 44v380H118z" fill="#fff"/><path d="M354 150v44h44z" fill="#cfe6e0"/>
        <path d="M150 196h26m-13-13v26" stroke="#00584A" strokeWidth="9"/><text x="192" y="205" fontFamily="Montserrat Variable" fontStyle="italic" fontWeight="900" fontSize="24" fill="#111">Receita</text>
        <g stroke="#111" strokeWidth="5" strokeLinecap="round"><path d="M150 256h150M150 284h206"/></g>
        <g stroke="#b9ccc7" strokeWidth="5" strokeLinecap="round"><path d="M150 312h190M150 340h206M150 368h120"/></g>
        <path d="M150 440c30-40 36 20 58-8s26 24 50-6 22 10 44 2" fill="none" stroke="#00584A" strokeWidth="5" strokeLinecap="round"/><path d="M150 466h180" stroke="#111" strokeWidth="2.5"/>
      </g>
      <g transform="translate(268 356) rotate(7)">
        <path d="M0 30h196v214H0z" fill="#007A66"/><path d="M196 30l40-26v214l-40 26z" fill="#00463b"/><path d="M0 30 40 4h196l-40 26z" fill="#12a88f"/>
        <path d="M0 176h196v36H0z" fill="#FFC82C"/><text x="16" y="202" fontFamily="Montserrat Variable" fontStyle="italic" fontWeight="900" fontSize="21" fill="#111">G genérico</text>
        <path d="M82 66h32v28h28v32h-28v28H82v-28H54V94h28z" fill="#fff"/>
      </g>
      <g transform="translate(66 484) rotate(-14)"><rect width="210" height="106" rx="16" fill="#dfe9e6"/><rect x="5" y="5" width="200" height="96" rx="12" fill="#f7fbfa"/>
        {[0,1,2,3,4].map((x)=>[0,1].map((y)=>(<g key={`${x}${y}`} transform={`translate(${28+x*39} ${32+y*42})`}><circle r="15" fill={x===4&&y===1?"#cddad6":"#fff"} stroke="#b9ccc7" strokeWidth="2"/>{!(x===4&&y===1)&&<path d="M-8 0H8" stroke="#FF5A0A" strokeWidth="3"/>}</g>)))}
      </g>
    </svg>
  );
}
const P = { fill: "none", stroke: "#111", strokeWidth: 2.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const Ic = ({ n }: { n: "papel" | "tempo" | "balanca" | "farmacia" | "escudo" | "etiqueta" | "globo" | "pessoas" }) => (
  <svg className="ic" viewBox="0 0 74 74" aria-hidden="true">{{
    papel: <><path d="M18 8h28l12 12v46H18z" {...P} fill="#fff"/><path d="M46 8v12h12" {...P}/><path d="M26 32h24M26 41h24M26 50h14" {...P}/><path d="m44 58 8 8 15-19" {...P} strokeWidth="5" stroke="#FF5A0A"/></>,
    tempo: <><circle cx="37" cy="40" r="25" {...P} fill="#fff"/><path d="M37 25v15l10 7M28 8h18M37 8v7" {...P}/><path d="M37 40V22a18 18 0 0 1 16 10z" fill="#FFC82C" stroke="#111" strokeWidth="2.4"/></>,
    balanca: <><path d="M37 10v52M22 62h30M14 22h46" {...P}/><path d="M14 22 5 44a10 10 0 0 0 18 0zM60 22l-9 22a10 10 0 0 0 18 0z" {...P} fill="#FFC82C"/><circle cx="37" cy="12" r="5" fill="#111"/></>,
    farmacia: <><path d="M10 28h54v36H10z" {...P} fill="#fff"/><path d="m8 28 6-16h46l6 16a9 9 0 0 1-14 4 10 10 0 0 1-15 0 10 10 0 0 1-15 0A9 9 0 0 1 8 28Z" {...P} fill="#17DCBB"/><path d="M37 41v16M29 49h16" {...P} strokeWidth="5"/></>,
    escudo: <><path d="M37 7 62 16v19c0 16-10 27-25 32-15-5-25-16-25-32V16z" {...P} fill="#fff"/><path d="M37 7v60c15-5 25-16 25-32V16z" fill="#17DCBB" stroke="#111" strokeWidth="2.4"/><path d="m26 37 8 8 15-17" {...P} strokeWidth="4.5"/></>,
    etiqueta: <><path d="M8 34 34 8h28v28L36 62z" {...P} fill="#FFC82C"/><circle cx="51" cy="19" r="4.5" fill="#fff" stroke="#111" strokeWidth="2.4"/><path d="m24 38 12 12M32 30l12 12" {...P}/></>,
    globo: <><circle cx="37" cy="37" r="28" {...P} fill="#fff"/><path d="M9 37h56M37 9c-20 18-20 38 0 56 20-18 20-38 0-56Z" {...P}/><circle cx="56" cy="54" r="12" fill="#FF9416" stroke="#111" strokeWidth="2.4"/><path d="M51 54h10" {...P}/></>,
    pessoas: <><circle cx="25" cy="24" r="10" {...P} fill="#FFC82C"/><circle cx="51" cy="28" r="8" {...P} fill="#fff"/><path d="M7 62c0-13 7-21 18-21s18 8 18 21z" {...P} fill="#fff"/><path d="M47 62h20c0-11-6-18-16-18-4 0-7 1-9 3" {...P} fill="#17DCBB"/></>,
  }[n]}</svg>
);
