import { Link } from "react-router-dom";
import PhotoGallery, { GalleryImage } from "@/components/PhotoGallery";
import ProjectDocuments, { ProjectDocument } from "@/components/ProjectDocuments";

const ladGallery: GalleryImage[] = [
  {
    "src": "/images/LAD/Qcar1.png",
    "caption": "QCar driving autonomously on the test track"
  },
  {
    "src": "/images/LAD/Qcar4.png",
    "caption": "QCar following the lane on the scaled city map"
  },
  {
    "src": "/images/LAD/Qcar2.png",
    "caption": "ROS Visual IDE monitoring the QCar on the track map"
  },
  {
    "src": "/images/LAD/Qcar3.png",
    "caption": "Live QCar camera and depth streams in the Visual IDE"
  },
  {
    "src": "/images/LAD/Screenshot from 2026-09-26 21-56-26.png",
    "caption": "ROS Visual IDE map creator",
    "kind": "figure"
  },
  {
    "src": "/images/LAD/SimLAD.png",
    "caption": "Autonomous vehicle simulation environment"
  }
];

const documents: ProjectDocument[] = [
  {
    title:
      "L.A.D: A Visual ROS 2 and Nav2 Platform for Learning, Prototyping, and Reproducing Autonomous Vehicle Software Architectures",
    type: "Research paper · 2026",
    description:
      "Open-source browser-based platform for composing, executing, and evaluating ROS 2 and Nav2 autonomous vehicle architectures from typed visual blocks, with a Lanelet2 simulator and a containerized runtime that deploys the same canvas on a physical Quanser QCar 2.",
    src: "/images/LAD/LAD_paper.pdf",
  },
];

const LAD = () => {
  const technologies = [
    "ROS 2",
    "Nav2",
    "Gazebo",
    "React",
    "Django",
    "Docker",
    "Python",
    "Autonomous Vehicles",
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
            2026 — Present · Adolfo Ibañez University
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            L.A.D. — Autonomous Vehicle Research Platform
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            A visual ROS 2 and Nav2 platform for learning, prototyping, and
            reproducing autonomous vehicle software architectures.
          </p>
        </div>

        {/* Hero */}
        <img
          src="/images/LAD/SimLAD.png"
          alt="L.A.D. autonomous vehicle simulation track"
          className="w-full max-h-[520px] object-cover rounded-lg mb-16"
        />

        {/* Overview */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">
            <span className="text-accent">//</span> Overview
          </h2>

          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              L.A.D. is a visual programming platform for designing,
              prototyping, and reproducing autonomous vehicle software
              architectures using ROS 2 and Nav2. Users compose robotics
              functionality through reusable visual blocks while the
              underlying ROS 2 communication and autonomy structure is
              preserved.
            </p>

            <p>
              The platform runs in the browser and connects each user to an
              isolated ROS 2 workspace, lowering the entry barrier to
              autonomous vehicle development for students and researchers.
            </p>
          </div>
        </section>

        {/* Architecture */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> System Architecture
          </h2>

          <img
            src="/images/LAD/lad_high_level_system.png"
            alt="L.A.D. high-level system architecture"
            className="rounded-lg w-full bg-white mb-6"
          />

          <p className="text-muted-foreground leading-relaxed">
            A React frontend communicates with a Django backend that manages
            users, sessions, and course progress, and dispatches commands to a
            Docker container running the ROS 2 infrastructure and Gazebo
            simulation for each workspace.
          </p>
        </section>

        {/* Tools */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> Platform Tools
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="border border-border rounded-lg overflow-hidden">
              <img
                src="/images/LAD/rosflow_editor.png"
                alt="Visual ROS 2 node editor"
                className="w-full h-64 object-cover object-left"
              />

              <div className="p-6">
                <p className="text-accent font-mono text-sm mb-2">
                  VISUAL PROGRAMMING
                </p>

                <h3 className="text-2xl font-semibold mb-3">
                  Visual ROS 2 Editor
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  Build ROS 2 nodes such as publishers and subscribers from
                  visual blocks and generate the corresponding Python code.
                </p>
              </div>
            </div>

            <div className="border border-border rounded-lg overflow-hidden">
              <img
                src="/images/LAD/road_network_editor.png"
                alt="Road network map editor"
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <p className="text-accent font-mono text-sm mb-2">
                  SIMULATION ENVIRONMENTS
                </p>

                <h3 className="text-2xl font-semibold mb-3">
                  Road Network Editor
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  Draw custom road networks and maps that are used as
                  simulation environments for autonomous navigation.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Evaluation */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> Beta Evaluation
          </h2>

          <img
            src="/images/LAD/mission_completion_time.png"
            alt="Average time to complete each beta mission"
            className="rounded-lg w-full mb-6"
          />

          <p className="text-muted-foreground leading-relaxed">
            Average completion time for each guided mission during the beta
            evaluation of the platform.
          </p>
        </section>

        {/* Papers */}
        <ProjectDocuments documents={documents} />

        <PhotoGallery title="QCar Platform & Visual IDE" images={ladGallery} intro="Running autonomous-vehicle software built with L.A.D. on the QCar platform and in simulation." />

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

export default LAD;
