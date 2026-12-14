// Clases compartidas por cabecera, pie y diapositivas.
export const bar = "flex h-14 items-center bg-bar px-[clamp(1rem,4vw,4rem)] text-meta text-body";
export const kicker = "text-meta font-bold tracking-[0.2em] text-amber uppercase";
export const chip = "rounded-md bg-amber px-2.5 py-1 text-meta font-extrabold text-bar";
export const rise = "animate-rise [animation-delay:calc(var(--i,0)*110ms)] motion-reduce:animate-none";
// Encabezado de columna dentro de una diapositiva, con su icono.
export const col = `flex items-center gap-2 ${kicker}`;
export const ico = "size-5";
