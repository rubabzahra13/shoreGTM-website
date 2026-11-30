import type { ReactNode } from "react";
import { ASSESSMENT, CALL, external } from "@/lib/links";

type ClosingProps = {
  title: ReactNode;
  text?: string;
  /** Only offer the call, for visitors who have already read about us. */
  callOnly?: boolean;
  /** Fills most of the screen, as the end of the home page. */
  tall?: boolean;
};

/** The end of a page: one clear next action. */
export function Closing({ title, text = "No brief needed. Bring the problem that keeps coming up.", callOnly = false, tall = false }: ClosingProps) {
  return (
    <section className={tall ? "closing tall" : "closing"} id="shore" aria-labelledby="closing-title">
      <div className="wrap">
        <div className="panel arrival" data-rise="">
          <p className="eyebrow">Landfall</p>
          <h2 id="closing-title">{title}</h2>
          <p>{text}</p>
          {callOnly ? (
            <a className="btn btn-main" href={CALL} {...external}>Book a 30-minute call</a>
          ) : (
            <>
              <a className="btn btn-main" href={ASSESSMENT} {...external}>Take the free assessment</a>
              <p className="note">
                About 15 minutes. Prefer to talk? <a href={CALL} {...external}>Book a 30-minute call</a>
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
