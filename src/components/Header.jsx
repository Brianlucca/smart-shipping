import { Github, Linkedin } from "lucide-react";
import InstallButton from "./InstallButton";

const links = [
  { href: "https://github.com/Brianlucca", label: "GitHub do autor", Icon: Github },
  { href: "https://www.linkedin.com/in/brian-lucca-cardozo/", label: "LinkedIn do autor", Icon: Linkedin },
];

export default function Header() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
      <a href="/" aria-label="Smart Shipping, página inicial" className="rounded-lg">
        <img src="/logo.svg" alt="Smart Shipping" width="214" height="40" className="h-10 w-auto" />
      </a>
      <nav className="flex items-center gap-1" aria-label="Instalar e links do autor">
        <InstallButton />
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
