import { ASSESSMENT, CALL, external } from "@/lib/links";

/** The two calls to action used across the site. */
export function Actions({ callLabel = "Book a 30-minute call" }: { callLabel?: string }) {
  return (
    <div className="actions">
      <a className="btn btn-main" href={ASSESSMENT} {...external}>Take the free assessment</a>
      <a className="btn btn-alt" href={CALL} {...external}>{callLabel}</a>
    </div>
  );
}
