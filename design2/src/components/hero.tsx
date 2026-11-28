import type { CSSProperties, ReactNode } from "react";
import { Nav } from "./nav";
import { asset } from "@/lib/asset";

type HeroProps = {
  image: string;
  title: string;
  focus?: string;
  large?: boolean;
  children: ReactNode;
};

export function Hero({ image, title, focus = "center", large = false, children }: HeroProps) {
  const style = { "--img": `url('${asset(image)}')`, "--focus": focus } as CSSProperties;

  return (
    <header className={large ? "hero hero-large" : "hero"} style={style}>
      <Nav />
      <div className="wrap intro">
        <h1>{title}</h1>
        {children}
      </div>
    </header>
  );
}
