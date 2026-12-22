import Image from "next/image";
import Link from "next/link";
import { availableGrade } from "@/features/curriculum/catalog";
import { ProfileSummary } from "@/features/profile/ui/ProfileSummary";

import { GradePicker } from "./GradePicker";
import { HomepageActivities } from "./HomepageActivities";

type TileTone = "lime" | "lilac" | "orange" | "cyan";

type WorldTileProps = {
  title: string;
  description: string;
  image: string;
  tone: TileTone;
  href?: string;
  action?: string;
  comingSoon?: boolean;
};

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

function WorldTile({
  title,
  description,
  image,
  tone,
  href,
  action,
  comingSoon,
}: WorldTileProps) {
  const content = (
    <>
      <span className="home-tile-art">
        <Image src={image} alt="" fill sizes="(max-width: 640px) 70vw, (max-width: 1000px) 40vw, 22vw" unoptimized />
      </span>
      <span className="home-tile-copy">
        <span className="home-tile-title">{title}</span>
        <span className="home-tile-description">{description}</span>
        {comingSoon ? (
          <span className="home-tile-button is-muted">Próximamente</span>
        ) : (
          <span className="home-tile-button"><span>{action}</span><Arrow /></span>
        )}
      </span>
    </>
  );

  const className = `home-tile tone-${tone}${comingSoon ? " is-coming-soon" : ""}`;
  return href && !comingSoon ? (
    <Link className={className} href={href} aria-label={`${title}: ${action}`}>
      {content}
    </Link>
  ) : (
    <article className={className} aria-label={`${title}, próximamente`}>
      {content}
    </article>
  );
}

export function HomepageContent() {
  const basePath = process.env.GITHUB_ACTIONS === "true" ? "/repaso-bilingue" : "";
  const assetPath = (path: string) => `${basePath}${path}`;

  return (
    <div className="chispitas-home">
      <section aria-labelledby="welcome-title" className="chispitas-hero">
        <div className="chispitas-hero-copy">
          <h1 id="welcome-title" lang="en">Welcome to Chispitas!</h1>
          <p className="chispitas-hero-subtitle" lang="en">Ready to play and learn?</p>
          <ProfileSummary />
        </div>
      </section>

      <GradePicker assetBasePath={basePath} availableGrade={availableGrade} />

      <HomepageActivities availableGrade={availableGrade}>
        <section id="home-worlds" aria-label="Mundos para explorar" tabIndex={-1} className="home-world-grid">
          <WorldTile
            title="Science World"
            description="Descubre la naturaleza y sus maravillas."
            image={assetPath("/images/homepage/science-garden.webp")}
            tone="lime"
            href="/scienceworld"
            action="Explorar"
          />
          <WorldTile
            title="English World"
            description="Practica palabras nuevas mientras juegas."
            image={assetPath("/images/homepage/english-book.webp")}
            tone="lilac"
            href="/englishworld"
            action="Explorar"
          />
          <WorldTile
            title="Social Science World"
            description="Descubre las personas y los lugares que nos rodean."
            image={assetPath("/images/homepage/social-science-world.webp")}
            tone="cyan"
            href="/socialscienceworld"
            action="Explorar"
          />
          <WorldTile
            title="My Little Friend"
            description="Conoce a tu compañero de aventuras."
            image={assetPath("/images/homepage/my-little-friend-dragon.webp")}
            tone="orange"
            href="/myfriend"
            action="Ver amigo"
          />
        </section>

        <section aria-label="Tu aventura" className="home-support-grid">
          <article className="home-support-card support-encourage">
            <div className="home-support-copy">
              <h2>Crea tus juegos</h2>
              <p>Elige palabras y practícalas con tus propios juegos.</p>
              <Link href="/exampreparation" className="home-text-link">Elegir palabras <Arrow /></Link>
            </div>
            <Image src={assetPath("/images/homepage/create-games.webp")} alt="" width={146} height={146} unoptimized />
          </article>

          <article className="home-support-card support-missions">
            <div className="home-support-copy">
              <h2>Crea tus fichas</h2>
              <p>Elige palabras y actividades para imprimir.</p>
              <Link href="/createworksheet" className="home-text-link">Crear ficha <Arrow /></Link>
            </div>
            <Image src={assetPath("/images/homepage/create-worksheets.webp")} alt="" width={146} height={146} unoptimized />
          </article>

          <article className="home-support-card support-stars">
            <div className="home-support-copy">
              <h2>Star Shop</h2>
              <p>Canjea tus estrellas por comida y objetos para tu amigo.</p>
              <Link href="/starshop" className="home-text-link">Visitar tienda <Arrow /></Link>
            </div>
            <Link href="/starshop" className="home-star-shop-image" aria-label="Abrir Star Shop">
              <Image src={assetPath("/images/homepage/star-chest.webp")} alt="" width={164} height={142} unoptimized />
            </Link>
          </article>

        </section>
      </HomepageActivities>
    </div>
  );
}
