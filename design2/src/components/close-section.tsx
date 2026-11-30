import type { ReactNode } from "react";
import { WavePhoto } from "./wave-photo";

type CloseSectionProps = {
  title: string;
  text?: string;
  /** Use directly after a teal section, so the photo flows out from under its swell. */
  tucked?: boolean;
  children: ReactNode;
};

export function CloseSection({ title, text, tucked = false, children }: CloseSectionProps) {
  return (
    <section className={tucked ? "row close close-tucked" : "row close"} aria-labelledby="close">
      <div className="wrap">
        <div className="copy">
          <h2 id="close">{title}</h2>
          {text && <p>{text}</p>}
          {children}
        </div>
      </div>
      <WavePhoto src="v2/web/contact.jpg" alt="" edge="left" className="side close-photo" position="62% center" />
    </section>
  );
}
