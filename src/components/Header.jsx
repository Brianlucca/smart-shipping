import { Github, Linkedin } from "lucide-react";

const links = [
  { href: "https://github.com/Brianlucca", label: "GitHub", Icon: Github },
  { href: "https://www.linkedin.com/in/brian-lucca-cardozo/", label: "LinkedIn", Icon: Linkedin },
];

export default function Header() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
      <div className="flex items-center gap-3">
        <img src="/logo.png" alt="" className="h-9 w-auto max-w-[64px] object-contain" />
        <div>
          <h1 className="text-lg font-bold leading-tight">Smart Shipping</h1>
          <p className="text-xs text-muted">Do computador para o celular em segundos</p>
        </div>
      </div>
      <nav className="flex gap-1" aria-label="Links do autor">
        {links.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid h-11 w-11 place-items-center rounded-xl text-muted hover:bg-line/50 hover:text-fg"
          >
            <Icon className="h-5 w-5" />
          </a>
        ))}
      </nav>
    </header>
  );
}
