"use client";

import { useState } from "react";
import Link from "next/link";
import { catalogo } from "./catalogo";

const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ingenier[íi]a/g, "ingeniero").trim();
const areas = [...new Set(catalogo.map(r => r.area))];
const labels: Record<string,string> = {
  homologacion: "Posible homologación", especial: "Homologación: requisitos específicos",
  equivalencia: "Posible equivalencia académica", revision: "Revisión individual necesaria",
};

export default function ProfesionesPage() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");
  const [route, setRoute] = useState("");
  const results = catalogo.filter(r => (!area || r.area === area) && (!route || r.route === route) &&
    normalize([r.title, ...r.destinations].join(" ")).includes(normalize(query)));
  return <>
    <section className="page-header"><div className="container">
      <p className="eyebrow">Catálogo preliminar · Perú – España</p>
      <h1>¿Cómo reconocer mi título peruano en España?</h1>
      <p>Consulta posibles destinos profesionales y distingue homologación de equivalencia académica.</p>
    </div></section>
    <section className="section"><div className="container">
      <p className="notice">Inventario orientativo en revisión. Las correspondencias no son oficiales ni garantizan una resolución favorable. Verifica tu formación y los requisitos del Ministerio antes de presentar una solicitud.</p>
      <div className="form-card">
        <div className="field-grid">
          <div className="field field-full"><label htmlFor="title-search">Busca tu título peruano o profesión española</label><input id="title-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ejemplo: Ingeniería Civil" /></div>
          <div className="field"><label htmlFor="area">Área profesional</label><select id="area" value={area} onChange={e=>setArea(e.target.value)}><option value="">Todas</option>{areas.map(a=><option key={a}>{a}</option>)}</select></div>
          <div className="field"><label htmlFor="route">Ruta orientativa</label><select id="route" value={route} onChange={e=>setRoute(e.target.value)}><option value="">Todas</option>{Object.entries(labels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></div>
        </div>
        <p aria-live="polite">{results.length} de {catalogo.length} títulos preliminares</p>
      </div>
      <div className="card-grid" style={{marginTop:"1.5rem"}}>
        {results.map(r=><article className="info-card" key={r.title}>
          <p className="eyebrow">{r.area}</p><h3>{r.title}</h3>
          <p><strong>{labels[r.route]}</strong></p>
          {r.destinations.length ? <><p>Posibles profesiones españolas:</p><ul>{r.destinations.map(d=><li key={d}>{d}</li>)}</ul></> : <p>{r.route==="equivalencia"?"Reconocimiento del nivel académico; no habilita por sí mismo una profesión regulada.":"Sin destino directo validado; requiere análisis individual."}</p>}
          <p className="helper">Correspondencia pendiente de validación individual.</p>
        </article>)}
      </div>
      {!results.length && <p>No encontramos coincidencias. Prueba otra denominación o realiza el diagnóstico individual.</p>}
      <div className="cta-panel" style={{marginTop:"2rem"}}><div><h2>Continúa con tu diagnóstico</h2><p>La decisión definitiva corresponde a la autoridad competente.</p></div><Link className="button" href="/diagnostico">Iniciar diagnóstico</Link></div>
      <p style={{marginTop:"1.5rem"}}>Marco normativo general (no acredita cada correspondencia): <a href="https://www.boe.es/eli/es/rd/2022/10/18/889">RD 889/2022</a> · <a href="https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-25029">RD 1074/2026 (vigente desde el 17 de enero de 2027)</a>.</p>
    </div></section>
  </>;
}
