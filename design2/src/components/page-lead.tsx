import type { ReactNode } from "react";
import { WavePhoto } from "./wave-photo";

type PageLeadProps = {
  title: string;
  photo: string;
  alt?: string;
  position?: string;
  home?: boolean;
  children: ReactNode;
};

/** First screen of every page: headline on the left, photo blending in from the right. */
export function PageLead({ title, photo, alt = "", position, home = false, children }: PageLeadProps) {
  return (
    <section className={home ? "row lead lead-home" : "row lead"} aria-labelledby="headline">
      <div className="wrap">
        <div className="copy">
          <h1 id="headline">{title}</h1>
          {children}
        </div>
      </div>
      <WavePhoto src={photo} alt={alt} edge="left" className="side lead-photo" position={position} eager />
    </section>
  );
}
