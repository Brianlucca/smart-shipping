import { FolderUp, ScanLine, Download } from "lucide-react";

const STEPS = [
  { Icon: FolderUp, title: "Escolha os arquivos", text: "Arraste ou selecione no PC." },
  { Icon: ScanLine, title: "Escaneie o QR Code", short: "Mostre o QR", text: "Com a câmera do celular." },
  { Icon: Download, title: "Baixe no celular", short: "Baixe no outro", text: "Toque em Baixar." },
];

export default function HowItWorks({ active = 1 }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-6" aria-labelledby="how-title">
      <h2 id="how-title" className="sr-only">Como funciona</h2>
      <ol className="grid grid-cols-3 gap-2">
        {STEPS.map(({ Icon, title, short = title, text }, i) => {
          const n = i + 1;
          const on = n === active;
          return (
            <li
              key={title}
              aria-current={on ? "step" : undefined}
              className={`flex flex-col items-center gap-2 rounded-2xl border p-3 text-center sm:flex-row sm:text-left transition-colors ${
                on ? "border-accent/60 bg-accent/10" : "border-line bg-surface"
              }`}
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${on ? "bg-accent text-ink" : "bg-line/60 text-accent"}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-sm font-semibold">
                  <span className="text-muted">{n}. </span>
                  <span className="sm:hidden">{short}</span>
                  <span className="hidden sm:inline">{title}</span>
                </span>
                <span className="hidden text-sm text-muted sm:block">{text}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
