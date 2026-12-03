import { Link } from "react-router-dom";
import { Award } from "lucide-react";
import PhotoGallery, { GalleryImage } from "@/components/PhotoGallery";

const W = "/images/EspoterApp/web";

const driverGallery: GalleryImage[] = [
  { src: `${W}/driver-01-destination.jpg`, caption: "The driver enters a destination", kind: "figure" },
  { src: `${W}/driver-02-searching.jpg`, caption: "Searching for available spots near the destination", kind: "figure" },
  { src: `${W}/driver-03-assigned.jpg`, caption: "The nearest spot is assigned", kind: "figure" },
  { src: `${W}/driver-04-navigation.jpg`, caption: "Route to the assigned spot", kind: "figure" },
  { src: `${W}/driver-05-free-window.jpg`, caption: "A free 45-second window to park", kind: "figure" },
  { src: `${W}/driver-06-session.jpg`, caption: "Per-minute parking session in progress", kind: "figure" },
  { src: `${W}/driver-07-summary.jpg`, caption: "Session summary with per-minute pricing", kind: "figure" },
];

const hostGallery: GalleryImage[] = [
  { src: `${W}/host-01-online.jpg`, caption: "The host goes online to make the spot available", kind: "figure" },
  { src: `${W}/host-02-request.jpg`, caption: "Incoming parking request", kind: "figure" },
  { src: `${W}/host-03-arrival.jpg`, caption: "The driver arrives, with in-app chat", kind: "figure" },
  { src: `${W}/host-04-session.jpg`, caption: "Live view while the spot is in use", kind: "figure" },
  { src: `${W}/host-05-payout.jpg`, caption: "Service finished and host earnings", kind: "figure" },
  { src: `${W}/host-06-earnings.jpg`, caption: "Earnings dashboard", kind: "figure" },
];

const launchGallery: GalleryImage[] = [
  { src: `${W}/app-home.jpg`, caption: "Choosing between driver and host mode", kind: "figure" },
  { src: `${W}/landing-hero.jpg`, caption: "Landing page inviting hosts to pre-register" },
  { src: `${W}/landing-preregistration.jpg`, caption: "Pre-registration confirmation with launch countdown and referral links", kind: "figure" },
  { src: `${W}/landing-page.jpg`, caption: "Landing page for drivers and hosts", kind: "figure" },
  { src: `${W}/landing-how-it-works.jpg`, caption: "How it works for hosts and drivers", kind: "figure" },
];

const Espoter = () => {
  const technologies = [
    "Team Leadership",
    "Product Design",
    "UX/UI Design",
    "Mobile App Prototyping",
    "Two-Sided Marketplace",
    "Landing Page",
    "Business Model",
    "Market Validation",
  ];

  const flows = [
    {
      tag: "DRIVER",
      title: "Find a spot instantly",
      steps: [
        "Enter a destination and get the nearest available spot.",
        "Follow the route and notify the host on arrival.",
        "Park within a free 45-second window.",
        "Pay per minute and end the session when you leave.",
      ],
    },
    {
      tag: "HOST",
      title: "Earn from an idle spot",
      steps: [
        "List a parking spot and go online when it's free.",
        "Accept incoming requests from nearby drivers.",
        "Let the driver in and follow the session live.",
        "Confirm the end of the service and receive the earnings.",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="max-w-5xl mx-auto px-6 py-16">

        {/* Back */}
        <Link
          to="/"
          className="text-accent hover:underline inline-block mb-10"
        >
          ← Back to portfolio
        </Link>

        {/* Header */}
        <div className="mb-12">
          <p className="text-accent font-mono mb-3">
            2022 — 2023 · CORFO Semilla Inicia · Arica & Parinacota, Chile
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Espoter — Parking-Sharing App
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            A two-sided mobile platform that connects drivers looking for
            parking with people who have an idle parking spot, funded by CORFO
            as one of the five most innovative ideas in the Arica & Parinacota
            region.
          </p>
        </div>

        {/* Hero */}
        <img
          src={`${W}/hero.jpg`}
          alt="Espoter app screens for drivers and hosts"
          className="w-full max-h-[520px] object-cover rounded-lg mb-16"
        />

        {/* Award */}
        <section className="mb-16">
          <div className="border border-border rounded-lg p-7 flex flex-col md:flex-row gap-6 md:items-center">
            <Award size={40} className="text-accent shrink-0" />
            <div>
              <p className="text-accent font-mono text-sm mb-2">
                CORFO SEMILLA INICIA · 2022 — 2023
              </p>
              <h3 className="text-2xl font-semibold mb-3">
                Top 5 Innovative Ideas in Arica & Parinacota
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Espoter was selected by CORFO, Chile's economic development
                agency, through its Semilla Inicia program as one of the five
                most innovative ideas in the Arica & Parinacota region, and
                received approximately
                USD 20,000 in funding to develop the product.
              </p>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">
            <span className="text-accent">//</span> Overview
          </h2>

          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Finding parking in busy city areas wastes time, while many
              private parking spots sit empty for most of the day. Espoter
              (later branded as Espots) turns those idle spots into on-demand
              parking: hosts list their spot and earn money when it's free, and
              drivers get the nearest available spot to their destination in a
              few taps.
            </p>

            <p>
              To develop it, I put together and led a team of two university
              friends, one from electrical engineering and one from computer
              science, plus a hired engineer. With the grant, we built the
              product end to end: the service model, per-minute pricing, the
              complete driver and host experiences in the mobile app, and a
              landing page with pre-registration and referral links to build a
              user base before launch.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> How It Works
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {flows.map((flow) => (
              <div key={flow.tag} className="border border-border rounded-lg p-6">
                <p className="text-accent font-mono text-sm mb-2">{flow.tag}</p>
                <h3 className="text-xl font-semibold mb-4">{flow.title}</h3>
                <ol className="space-y-3">
                  {flow.steps.map((step, i) => (
                    <li key={step} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                      <span className="text-accent font-mono">{i + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* Design decisions */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> Product Design
          </h2>

          <div className="space-y-10">
            <div>
              <h3 className="text-xl font-semibold mb-3">
                Automatic Matching
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Instead of browsing listings, the driver only enters a
                destination. The platform finds the closest available spot and
                sends the request to its host, so getting a spot takes about as
                long as requesting a ride.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Fair, Per-Minute Pricing
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Drivers pay only for the minutes they use. A free 45-second
                window after arrival covers the time needed to park, and both
                sides see the session timer live, which keeps billing
                transparent for drivers and hosts.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Trust Between Strangers
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Phone verification and identity data for drivers, in-app chat
                on arrival, and sessions that the host starts and only closes
                once the car has left were designed to make sharing a private
                parking spot feel safe.
              </p>
            </div>
          </div>
        </section>

        <PhotoGallery title="Driver App" images={driverGallery} intro="From entering a destination to paying for the parking session." />

        <PhotoGallery title="Host App" images={hostGallery} intro="Publishing a spot, accepting requests, and earning from each session." />

        <PhotoGallery title="Brand & Landing Page" images={launchGallery} intro="Pre-launch landing page used to collect pre-registrations from future hosts and drivers." />

        {/* Technologies */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">
            <span className="text-accent">//</span> Skills
          </h2>

          <div className="flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="border border-border rounded-md px-3 py-2 text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
};

export default Espoter;
