export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-6 pt-2 text-center lg:text-left" aria-labelledby="hero-title">
      <h1 id="hero-title" className="text-balance text-2xl font-bold leading-tight sm:text-4xl">
        Mande arquivos do PC para o celular, <span className="text-accent">sem cadastro</span>
      </h1>
      <p className="mt-2 max-w-2xl text-base text-muted lg:max-w-3xl">
        Escolha os arquivos aqui, escaneie o QR Code com a câmera do celular e baixe na hora. Nada de login, cabo ou WhatsApp.
      </p>
    </section>
  );
}
