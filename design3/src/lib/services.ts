// Shore GTM's five services, each reached from the problem a visitor recognises.
export const SERVICES = [
  {
    slug: "gtm-diagnostic",
    name: "GTM Diagnostic",
    quote: "Growth is off target and we don’t know why.",
    plain: "Find what’s slowing you down",
    how: "We look at your data, handoffs and daily work, and listen to what slows your team down.",
    get: ["The real problem", "The evidence for it", "A clear next move"],
  },
  {
    slug: "ai-investment-prioritization",
    name: "AI Investment Prioritization",
    quote: "Too many AI ideas. Which will pay off?",
    plain: "Choose what’s worth fixing first",
    how: "We score each idea. You re-order the list based on how your business really works.",
    get: ["A ranked list", "What to pause or stop", "A business case for the best bets"],
  },
  {
    slug: "strategy-and-roadmap",
    name: "Strategy & Roadmap",
    quote: "We know the problem. What should we do?",
    plain: "Decide how to fix it",
    how: "We define the fix, who owns it, what happens first and how success is measured.",
    get: ["A focused plan", "Clear priorities and owners", "A 90-day path forward"],
  },
  {
    slug: "gtm-build",
    name: "GTM Build",
    quote: "We need a team to build the fix.",
    plain: "Get it built with you",
    how: "We record where you’re starting, then build in stages. In regular feedback calls you see new features and tell us what to change.",
    get: ["A tested, working solution", "Help getting your team using it", "A before-and-after measure"],
  },
  {
    slug: "gtm-ai-advisory",
    name: "GTM AI Advisory",
    quote: "We need ongoing guidance on AI.",
    plain: "Senior guidance as you go",
    how: "Senior guidance without hiring a full-time AI executive. We review results with your leadership team.",
    get: ["Clear calls on what to scale", "What to pause", "What to stop"],
  },
];

/** Compass bearing, in degrees, of each service on the dial. */
export const bearing = (index: number) => index * (360 / SERVICES.length);

/** The nearest way round from one angle to another, so the needle never spins the long way. */
export const shortestTurn = (from: number, to: number) => ((((to - from) % 360) + 540) % 360) - 180;
