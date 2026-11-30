import { asset } from "@/lib/asset";

export function PatrickByline() {
  return (
    <div className="byline">
      <img src={asset("patrick.png")} alt="" />
      <p><strong>Patrick Rooney</strong>Founder, Shore GTM</p>
    </div>
  );
}
