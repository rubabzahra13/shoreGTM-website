import { Actions } from "./actions";

export function ClosingBand({ white = false }: { white?: boolean }) {
  return (
    <section className={white ? "section section-white" : "section"}>
      <div className="wrap">
        <div className="band band-dark">
          <div>
            <h2>Not sure what’s wrong? Start there.</h2>
            <p>No brief needed. Bring the problem that keeps coming up.</p>
          </div>
          <Actions />
        </div>
      </div>
    </section>
  );
}
