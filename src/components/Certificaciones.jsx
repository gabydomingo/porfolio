import { cursos, principales } from '../data/certificaciones';
import { t, textos } from '../data/textos';

// object-contain y no cover: un certificado recortado pierde justo el nombre.
// La ficha de color queda como respaldo mientras no esté la imagen.
function Insignia({ cert, idioma }) {
  if (!cert.imagen) {
    return (
      <span
        className="font-display flex h-28 w-28 flex-none items-center justify-center rounded-2xl text-[15px] font-extrabold"
        style={{ background: cert.bg, color: cert.fg }}
      >
        {cert.sigla}
      </span>
    );
  }
  return (
    <img
      src={cert.imagen}
      alt={t(cert.nombre, idioma)}
      className="h-28 w-28 flex-none rounded-2xl bg-tagbg object-contain p-2"
    />
  );
}

export default function Certificaciones({ idioma }) {
  return (
    <section className="mx-auto flex w-full max-w-[920px] flex-col gap-[26px]">
      <h2 className="reveal font-display m-0 text-[clamp(24px,3.2vw,30px)] font-bold tracking-[-0.02em]">
        {t(textos.secciones.certificaciones, idioma)}
      </h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-[18px]">
        {principales.map((c) => (
          <div
            key={c.id}
            className="reveal flex items-center gap-[18px] rounded-2xl bg-surf p-5 shadow-soft"
          >
            <Insignia cert={c} idioma={idioma} />
            <div className="flex flex-col gap-[3px]">
              <span className="text-[15px] leading-[1.35] font-semibold">
                {t(c.nombre, idioma)}
              </span>
              <span className="text-[13px] text-sec">
                {t(c.organizacion, idioma)}
              </span>
              {c.verificar && (
                <a
                  href={c.verificar}
                  target="_blank"
                  rel="noopener"
                  className="mt-[6px] text-[12.5px] font-semibold text-vio"
                >
                  {t(textos.certificaciones.verificar, idioma)} →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="reveal flex flex-col gap-3">
        <h3 className="font-display m-0 text-[15px] font-bold tracking-[-0.01em] text-sec">
          {t(textos.certificaciones.otros, idioma)}
        </h3>
        <div className="flex flex-col gap-[6px]">
          {cursos.map((c) => (
            <a
              key={c.id}
              href={c.verificar}
              target="_blank"
              rel="noopener"
              className="boton flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-xl px-[14px] py-[10px] transition-colors duration-200 hover:bg-viosoft"
            >
              <span className="text-[14px] font-semibold">{c.nombre}</span>
              <span className="text-[12.5px] text-sec">
                {c.organizacion} · {t(c.detalle, idioma)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
