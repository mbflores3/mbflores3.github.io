import { Link } from "react-router-dom";
import { Github } from "lucide-react";
import PhotoGallery, { GalleryImage } from "@/components/PhotoGallery";

const robotGallery: GalleryImage[] = [
  {
    "src": "/images/Collision-Detection/Robot1.png",
    "caption": "Paltech's autonomous robot in a grassland field"
  },
  {
    "src": "/images/Collision-Detection/Robot2.png",
    "caption": "The robot operating on pasture"
  }
];

const dataGallery: GalleryImage[] = [
  {
    "src": "/images/Collision-Detection/dataset-overview.png",
    "caption": "Motor current of all 319 extraction cycles, split by peak current",
    "kind": "figure"
  },
  {
    "src": "/images/Collision-Detection/signals.png",
    "caption": "Motor current and RPM in a normal cycle vs. a cycle with a collision",
    "kind": "figure"
  },
  {
    "src": "/images/Collision-Detection/labeling.png",
    "caption": "Derivative-based detection of the collision instant used to label windows",
    "kind": "figure"
  },
  {
    "src": "/images/Collision-Detection/confusion-matrix.png",
    "caption": "Confusion matrix of the Gradient Boosting classifier on the test split",
    "kind": "figure"
  }
];

const CollisionDetection = () => {
  const technologies = [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Gradient Boosting",
    "Signal Processing",
    "Feature Engineering",
    "ROS 2",
    "Matplotlib",
  ];

  const pipeline = [
    {
      node: "publisher",
      role: "Data stream",
      text: "Replays the motor current of a recorded extraction cycle, one sample at a time, on a ROS 2 topic.",
    },
    {
      node: "subscriber",
      role: "Classifier",
      text: "Keeps a rolling 10-sample window, extracts the features, and runs the trained model on every new sample.",
    },
    {
      node: "abort_cycle",
      role: "Safety service",
      text: "Trigger service called when a collision is predicted. An alarm topic also stops the data stream.",
    },
  ];

  const features = [
    "Last normalized current value",
    "Slope over the full window",
    "Short-term slope over the last samples",
    "Window minimum",
    "Window standard deviation",
    "Window mean",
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
            2023 · Paltech · Technical Challenge
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Collision Detection for an Agricultural Robot
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            A machine-learning model that detects collisions of an agricultural
            robot's extraction tool from its motor current, integrated into
            ROS 2 to abort the cycle in real time.
          </p>

          <a
            href="https://github.com/mbflores3/Colission-detection"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 text-sm border border-border rounded-md px-4 py-2 hover:border-accent hover:text-accent transition-colors"
          >
            <Github size={16} />
            View code on GitHub
          </a>
        </div>

        {/* Hero */}
        <img
          src="/images/Collision-Detection/Robot2.png"
          alt="Paltech agricultural robot on pasture"
          className="w-full max-h-[520px] object-cover rounded-lg mb-16"
        />

        {/* Overview */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">
            <span className="text-accent">//</span> Overview
          </h2>

          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Paltech's robot works in grassland, where each extraction cycle
              drives a tool into the ground. When the tool hits an obstacle,
              the cycle has to be stopped quickly to avoid damage to the
              mechanism.
            </p>

            <p>
              Working from logged extraction cycles (motor current, RPM, depth,
              and timestamps), I built a pipeline that labels collision events,
              extracts features from short windows of motor current, and trains
              a classifier to recognize a collision as it starts. The model was
              then deployed in a ROS 2 simulation that streams recorded data and
              triggers an abort service when a collision is detected.
            </p>
          </div>
        </section>

        {/* Data & Labeling */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> Data & Labeling
          </h2>

          <div className="space-y-10">
            <div>
              <h3 className="text-xl font-semibold mb-3">
                Separating Collision Cycles
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                The dataset contains 319 extraction cycles. Collision cycles show
                a sharp rise in motor current as the tool meets resistance, so a
                peak-current threshold was used to split them: 271 cycles with a
                collision and 48 normal ones.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Finding the Collision Instant
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To train a model that reacts during the cycle, I needed to know
                when each collision starts, not only whether one happened. The
                current is smoothed with a moving average, differentiated, and
                compared against an adaptive bound (rolling mean plus two
                standard deviations of the derivative). The first sample where
                the derivative crosses the bound while the current is above
                3.5 marks the collision. This located the onset in 270 of the 271
                collision cycles, typically right as the current starts to
                climb, well before it peaks.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Sliding Windows
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Each cycle was cut into 10-sample sliding windows. The window
                ending at the collision instant is labeled as a collision; the
                windows before it are labeled as normal operation. Since
                collisions are rare at the window level, the classes were
                rebalanced by upsampling collision windows and downsampling
                normal ones.
              </p>
            </div>
          </div>
        </section>

        {/* Model */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> Model
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>
                Every window is normalized by its maximum value and summarized
                into six features that capture the level and trend of the
                current. The same features are computed online by the ROS 2
                node, so training and deployment use identical inputs.
              </p>

              <p>
                I compared an SVM, a Random Forest, and a Gradient Boosting
                classifier. Gradient Boosting was selected and exported with
                joblib for deployment. On the held-out test split it detected
                every collision window, with a small number of false alarms on
                normal windows.
              </p>
            </div>

            <div className="border border-border rounded-lg p-6">
              <p className="text-accent font-mono text-sm mb-4">
                FEATURES PER WINDOW
              </p>
              <ul className="space-y-2 text-sm">
                {features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="text-accent font-mono">›</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ROS 2 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">
            <span className="text-accent">//</span> ROS 2 Integration
          </h2>

          <p className="text-muted-foreground leading-relaxed mb-8 max-w-3xl">
            To test the model the way it would run on the robot, I built a
            ROS 2 package with three nodes. If no collision is detected, the
            simulation runs until the recorded cycle ends.
          </p>

          <div className="flex flex-col md:flex-row md:items-stretch gap-3">
            {pipeline.map((step, i) => (
              <div key={step.node} className="flex flex-col md:flex-row md:items-center gap-3 flex-1">
                <div className="border border-border rounded-lg p-5 flex-1 h-full">
                  <p className="text-accent font-mono text-sm mb-1">
                    {step.role.toUpperCase()}
                  </p>
                  <h3 className="font-mono font-semibold mb-2">{step.node}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.text}
                  </p>
                </div>
                {i < pipeline.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-accent font-mono text-xl text-center md:px-1 rotate-90 md:rotate-0"
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <PhotoGallery title="Data & Results" images={dataGallery} intro="Figures generated from the recorded extraction cycles and the trained model." />

        <PhotoGallery title="The Robot" images={robotGallery} intro="The agricultural robot this collision-detection system was designed for." />

        {/* Technologies */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">
            <span className="text-accent">//</span> Technologies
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

export default CollisionDetection;
