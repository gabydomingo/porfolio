import { cursos, principales } from '../data/certificaciones';
import { t, textos } from '../data/textos';

// object-contain y no cover: un certificado recortado pierde justo el nombre.
// Las proporciones van de 1.29 a 1.43, así que en un hueco 4:3 entran todos
// con apenas un margen y ninguno se corta.
function Certificado({ imagen, alt, sigla, bg, fg, clase }) {
  if (!imagen) {
    return (
      <span
        className={`font-display flex items-center justify-center rounded-xl text-[15px] font-extrabold ${clase}`}
        style={{ background: bg, color: fg }}
      >
        {sigla}
      </span>
    );
  }
  return (
    <img
      src={imagen}
      alt={alt}
      loading="lazy"
      className={`rounded-xl bg-tagbg object-contain ${clase}`}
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
            className="reveal flex items-center gap-4 rounded-2xl bg-surf p-4 shadow-soft"
          >
            <Certificado
              imagen={c.imagen}
              alt={t(c.nombre, idioma)}
              sigla={c.sigla}
              bg={c.bg}
              fg={c.fg}
              clase="h-[84px] w-[112px] flex-none"
            />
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

      <div className="flex flex-col gap-4">
        <h3 className="reveal font-display m-0 text-[15px] font-bold tracking-[-0.01em] text-sec">
          {t(textos.certificaciones.otros, idioma)}
        </h3>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4">
          {cursos.map((c) => (
            <a
              key={c.id}
              href={c.verificar}
              target="_blank"
              rel="noopener"
              className="boton pcard reveal flex flex-col gap-[10px] rounded-2xl bg-surf p-3 shadow-soft transition-[transform,box-shadow] duration-[250ms] hover:-translate-y-1 hover:shadow-card"
            >
              <Certificado
                imagen={c.imagen}
                alt={c.nombre}
                sigla="Alura"
                bg="#E6EBF5"
                fg="#5B5B6B"
                clase="aspect-[4/3] w-full"
              />
              <div className="flex flex-col gap-[2px] px-1 pb-1">
                <span className="text-[13px] leading-[1.35] font-semibold">
                  {c.nombre}
                </span>
                <span className="text-[11.5px] text-sec">
                  {c.organizacion} · {t(c.detalle, idioma)}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
