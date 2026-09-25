import { TransitionLink } from "@/components/transition-link";
export default function NotFound() {
  return (
    <main className="site-shell" id="main">
      <section className="panel not-found">
        <p className="eyebrow">404 / NOT FOUND</p>
        <h1>
          This page has
          <br />
          moved out of frame.
        </h1>
        <TransitionLink className="button button-dark" href="/">
          Back to the portfolio ↗
        </TransitionLink>
      </section>
    </main>
  );
}
