import { Link } from "react-router-dom";
import PhotoGallery, { GalleryImage } from "@/components/PhotoGallery";

const buildGallery: GalleryImage[] = [
  {
    "src": "/images/Robot-X/drone4.jpeg",
    "caption": "Assembling the multirotor frame"
  },
  {
    "src": "/images/Robot-X/drone1.jpeg",
    "caption": "Custom UAV frame with 3D-printed parts"
  },
  {
    "src": "/images/Robot-X/drone2.jpeg",
    "caption": "Configuring the flight controller"
  },
  {
    "src": "/images/Robot-X/drone8.jpeg",
    "caption": "Flight-controller sensor calibration"
  },
  {
    "src": "/images/Robot-X/drone3.jpeg",
    "caption": "FPV goggles during flight tests"
  },
  {
    "src": "/images/Robot-X/opencv-landing.png",
    "caption": "UAV precision landing development"
  }
];

const teamGallery: GalleryImage[] = [
  {
    "src": "/images/Robot-X/Caleuche4.png",
    "caption": "UAV set up before the competition"
  },
  {
    "src": "/images/Robot-X/web/DSC05033.jpg",
    "caption": "Team preparing the vehicles"
  },
  {
    "src": "/images/Robot-X/web/DSC05051.jpg",
    "caption": "Configuring the onboard software"
  },
  {
    "src": "/images/Robot-X/web/DSC05093.jpg",
    "caption": "Wiring the BlueROV tether"
  },
  {
    "src": "/images/Robot-X/web/DSC05095.jpg",
    "caption": "Prototyping electronics on a breadboard"
  },
  {
    "src": "/images/Robot-X/web/DSC05096.jpg",
    "caption": "BlueROV and control software"
  },
  {
    "src": "/images/Robot-X/web/DSC05104.jpg",
    "caption": "Debugging with the team"
  },
  {
    "src": "/images/Robot-X/web/DSC05105.jpg",
    "caption": "Integration session"
  },
  {
    "src": "/images/Robot-X/web/DSC05107.jpg",
    "caption": "BlueROV setup"
  },
  {
    "src": "/images/Robot-X/web/DSC05141.jpg",
    "caption": "Team integration workspace"
  },
  {
    "src": "/images/Robot-X/web/DSC05145.jpg",
    "caption": "Bench power supply and test circuit"
  },
  {
    "src": "/images/Robot-X/web/DSC05200.jpg",
    "caption": "Monitoring a test run"
  },
  {
    "src": "/images/Robot-X/web/DSC05245.jpg",
    "caption": "Team during pool testing"
  },
  {
    "src": "/images/Robot-X/web/DSC05246.jpg",
    "caption": "Team during pool testing"
  }
];

const waterGallery: GalleryImage[] = [
  {
    "src": "/images/Robot-X/web/DSC05209.jpg",
    "caption": "Deploying the BlueROV"
  },
  {
    "src": "/images/Robot-X/web/DSC05236.jpg",
    "caption": "BlueROV in the pool"
  },
  {
    "src": "/images/Robot-X/web/DSC05243.jpg",
    "caption": "BlueROV in the pool"
  },
  {
    "src": "/images/Robot-X/web/DSC05280.jpg",
    "caption": "WAM-V surface vehicle"
  },
  {
    "src": "/images/Robot-X/web/DSC06257.jpg",
    "caption": "Pool test session"
  },
  {
    "src": "/images/Robot-X/web/DSC06262.jpg",
    "caption": "Operating from the control station"
  },
  {
    "src": "/images/Robot-X/web/DSC06265.jpg",
    "caption": "BlueROV underwater run"
  },
  {
    "src": "/images/Robot-X/web/DSC06281.jpg",
    "caption": "Team test station"
  },
  {
    "src": "/images/Robot-X/web/DSC06289.jpg",
    "caption": "Test station by the pool"
  },
  {
    "src": "/images/Robot-X/web/DSC06358.jpg",
    "caption": "Launching the BlueROV"
  },
  {
    "src": "/images/Robot-X/web/DSC06363.jpg",
    "caption": "Tether handling"
  },
  {
    "src": "/images/Robot-X/web/DSC06384.jpg",
    "caption": "Launching the BlueROV"
  },
  {
    "src": "/images/Robot-X/web/DSC06386.jpg",
    "caption": "BlueROV diving"
  },
  {
    "src": "/images/Robot-X/web/DSC06387.jpg",
    "caption": "BlueROV and surface vehicle"
  },
  {
    "src": "/images/Robot-X/web/DSC06406.jpg",
    "caption": "BlueROV surfacing"
  },
  {
    "src": "/images/Robot-X/web/DSC06414.jpg",
    "caption": "BlueROV underwater"
  },
  {
    "src": "/images/Robot-X/web/DSC06415.jpg",
    "caption": "BlueROV underwater"
  }
];

const uavGallery: GalleryImage[] = [
  {
    "src": "/images/Robot-X/Caleuche3.png",
    "caption": "UAV operating together with the WAM-V"
  },
  {
    "src": "/images/Robot-X/web/DSC05329.jpg",
    "caption": "UAV flight test"
  },
  {
    "src": "/images/Robot-X/web/DSC05330.jpg",
    "caption": "UAV flight test"
  },
  {
    "src": "/images/Robot-X/web/DSC05336.jpg",
    "caption": "UAV in flight"
  },
  {
    "src": "/images/Robot-X/web/DSC05338.jpg",
    "caption": "UAV in flight"
  },
  {
    "src": "/images/Robot-X/web/DSC05352.jpg",
    "caption": "UAV takeoff from the landing pad"
  },
  {
    "src": "/images/Robot-X/web/DSC05367.jpg",
    "caption": "UAV flight test"
  },
  {
    "src": "/images/Robot-X/web/DSC05409.jpg",
    "caption": "Team Caleuche aerial, surface, and underwater fleet"
  },
  {
    "src": "/images/Robot-X/web/DSC05420.jpg",
    "caption": "BlueROV and UAV"
  },
  {
    "src": "/images/Robot-X/web/DSC05422.jpg",
    "caption": "Team UAV"
  }
];

const simGallery: GalleryImage[] = [
  {
    "src": "/images/Robot-X/Screenshot from 2026-06-10 22-47-04.png",
    "caption": "Simulated maritime environment"
  },
  {
    "src": "/images/Robot-X/Screenshot from 2026-06-10 22-47-20.png",
    "caption": "Vehicle in the simulated lake"
  },
  {
    "src": "/images/Robot-X/Screenshot from 2026-06-10 22-47-57.png",
    "caption": "Simulation with controller output"
  },
  {
    "src": "/images/Robot-X/Screenshot from 2026-06-10 22-48-13.png",
    "caption": "Simulation with controller output"
  },
  {
    "src": "/images/Robot-X/Screenshot from 2026-06-10 22-49-03.png",
    "caption": "Underwater simulation"
  },
  {
    "src": "/images/Robot-X/Screenshot from 2026-06-10 22-49-18.png",
    "caption": "Underwater simulation"
  },
  {
    "src": "/images/Robot-X/bluerov-simulation.png",
    "caption": "BlueROV control development and simulation"
  }
];

const RobotX = () => {
  const technologies = [
    "Python",
    "ROS / ROS 2",
    "OpenCV",
    "Computer Vision",
    "Gazebo",
    "UAV",
    "BlueROV",
    "3D Printing",
    "GNSS",
    "Feedback Control",
    "Autonomous Systems",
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
            2021 — 2022 & 2026 · Team Caleuche · Maritime RobotX
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Multi-Platform Robotics for Maritime RobotX
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            From undergraduate research on vision-based UAV precision landing
            to aerial, surface, and underwater robotic systems developed for
            the international Maritime RobotX competition.
          </p>
        </div>

        {/* Hero */}
        <img
          src="/images/Robot-X/Caleuche1.png"
          alt="Team Caleuche robotic platforms for Maritime RobotX"
          className="w-full max-h-[520px] object-cover rounded-lg mb-16"
        />

        {/* Overview */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">
            <span className="text-accent">//</span> Overview
          </h2>

          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Team Caleuche was created at Pontificia Universidad Católica de
              Chile after the university was invited to participate in the
              international Maritime RobotX competition. My involvement with
              the team has extended across multiple years and robotic
              platforms, combining undergraduate research, aerial robotics,
              autonomous surface systems, and underwater robotics.
            </p>

            <p>
              My first contribution originated from undergraduate research on
              autonomous UAV precision landing under the supervision of Prof.
              Giancarlo Troni. I built and integrated a custom UAV platform and
              developed a computer-vision-based precision landing system using
              Python, ROS, and OpenCV.
            </p>

            <p>
              This research became directly connected to Team Caleuche's
              participation in Maritime RobotX 2022, where the precision
              landing problem evolved toward enabling the UAV to autonomously
              land on the team's WAM-V surface vehicle while operating on the
              water.
            </p>

            <p>
              In 2026, I returned to the project to work on an underwater
              robotic platform incorporated into the competition system. My
              responsibility focuses on the development of position and
              velocity control for a BlueROV, providing the motion-control
              capabilities required to execute the different mission tasks
              defined by the competition.
            </p>
          </div>
        </section>

        {/* Undergraduate Research */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> Undergraduate Research
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-center">

            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <div>
                <p className="text-accent font-mono text-sm mb-2">
                  2021 — 2022 · UAV PRECISION LANDING
                </p>

                <h3 className="text-2xl font-semibold text-foreground mb-4">
                  Vision-Based Autonomous Landing
                </h3>
              </div>

              <p>
                Under the supervision of Prof. Giancarlo Troni, I conducted
                undergraduate research on autonomous UAV precision landing.
                The objective was to investigate how onboard computer vision
                could be used to detect a landing target and autonomously guide
                a multirotor toward it.
              </p>

              <p>
                I built and integrated the experimental UAV platform,
                including its structural components, brushless motors,
                propellers, ESCs, flight-control electronics, and onboard
                camera. This work involved both hardware integration and
                software development as part of a complete robotic system.
              </p>

              <p>
                On the software side, I implemented a computer-vision-based
                landing pipeline using Python, ROS, and OpenCV. Camera imagery
                was processed to detect and track the landing target, providing
                information to the landing logic used to guide the UAV during
                its final approach.
              </p>
            </div>

            <img
              src="/images/Robot-X/research-uav.jpeg"
              alt="UAV used for undergraduate precision landing research"
              className="rounded-lg w-full"
            />

          </div>

          {/* Optional research images */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">

            <img
              src="/images/Robot-X/research-uav-build.jpeg"
              alt="Experimental UAV platform development"
              className="rounded-lg w-full h-72 object-cover"
            />

            <img
              src="/images/Robot-X/opencv-landing1.jpeg"
              alt="OpenCV target detection for UAV precision landing"
              className="rounded-lg w-full h-72 object-cover"
            />

          </div>
        </section>

        {/* Research to Competition */}
        <section className="mb-16">
          <div className="border border-border rounded-lg p-7">
            <p className="text-accent font-mono text-sm mb-3">
              RESEARCH → FIELD APPLICATION
            </p>

            <h3 className="text-2xl font-semibold mb-4">
              From Precision Landing Research to Maritime RobotX
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              The undergraduate research provided the technical foundation for
              my later work with Team Caleuche. The initial precision-landing
              problem was extended from a controlled experimental scenario to
              the more demanding task of landing on a WAM-V surface vehicle,
              where the landing platform itself moved as a consequence of
              vessel motion and environmental conditions.
            </p>
          </div>
        </section>

        {/* Robotic Platforms */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> Robotic Platforms
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {/* UAV */}
            <div className="border border-border rounded-lg overflow-hidden">
              <img
                src="/images/Robot-X/Caleuche2.png"
                alt="Custom UAV developed for Maritime RobotX"
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <p className="text-accent font-mono text-sm mb-2">
                  2022 · AERIAL ROBOTICS
                </p>

                <h3 className="text-2xl font-semibold mb-3">
                  Autonomous UAV
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  Extended my undergraduate precision-landing research into a
                  competition-oriented UAV capable of operating together with
                  the team's autonomous WAM-V surface vehicle.
                </p>
              </div>
            </div>

            {/* BlueROV */}
            <div className="border border-border rounded-lg overflow-hidden">
              <img
                src="/images/Robot-X/bluerov.jpeg"
                alt="BlueROV underwater robotic platform"
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <p className="text-accent font-mono text-sm mb-2">
                  2026 · UNDERWATER ROBOTICS
                </p>

                <h3 className="text-2xl font-semibold mb-3">
                  BlueROV Control
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  Development of position and velocity control capabilities for
                  an underwater vehicle integrated into the team's robotic
                  system for competition mission execution.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Technical Work */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> Technical Work
          </h2>

          <div className="space-y-10">

            {/* UAV Construction */}
            <div>
              <h3 className="text-xl font-semibold mb-3">
                UAV Design & Hardware Integration
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                I participated in the end-to-end development of the UAV
                platform, starting from its mechanical structure and
                3D-printed components. I integrated the propulsion and control
                hardware, including brushless motors, propellers, ESCs,
                flight-control electronics, and the onboard camera required
                for autonomous landing.
              </p>
            </div>

            {/* Vision */}
            <div>
              <h3 className="text-xl font-semibold mb-3">
                Computer Vision & Autonomous Precision Landing
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                Starting from my undergraduate research, I developed a
                computer-vision-based precision landing pipeline using Python,
                ROS, and OpenCV. The system processed onboard camera imagery to
                detect and track a visual landing target and used this
                information to support guidance of the UAV during its approach.
              </p>

              <p className="text-muted-foreground leading-relaxed mt-4">
                For Maritime RobotX, this work was extended to the more
                challenging problem of landing on a WAM-V operating on the
                water, introducing platform motion and real-world
                environmental variability into the landing problem.
              </p>
            </div>

            {/* WAM-V */}
            <div>
              <h3 className="text-xl font-semibold mb-3">
                Integration with the WAM-V
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                The UAV operated as part of a broader autonomous maritime
                robotic system. Development therefore required integration and
                testing with the WAM-V platform and its onboard sensing and
                autonomy infrastructure, connecting aerial robotics with the
                surface vehicle's mission execution.
              </p>
            </div>

            {/* BlueROV */}
            <div>
              <h3 className="text-xl font-semibold mb-3">
                BlueROV Position & Velocity Control
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                For the 2026 stage of the project, I am responsible for
                developing the motion-control capabilities of the BlueROV. My
                work focuses on closed-loop position and velocity control so
                that higher-level autonomy modules can command the underwater
                vehicle reliably while executing the mission tasks required by
                the competition.
              </p>
            </div>

            {/* Multi-platform */}
            <div>
              <h3 className="text-xl font-semibold mb-3">
                Multi-Platform Robotic Integration
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                Across the different stages of Team Caleuche, I have worked
                with robotic systems operating in aerial, surface, and
                underwater environments. This has involved integrating
                sensing, perception, control, communication, and autonomy
                components across platforms with very different physical
                characteristics and operational constraints.
              </p>
            </div>

          </div>
        </section>

        <PhotoGallery title="UAV Build" images={buildGallery} intro="Building and configuring the custom multirotor used for the precision-landing research." />

        <PhotoGallery title="Team & Integration" images={teamGallery} intro="Preparing the vehicles with Team Caleuche UC." />

        <PhotoGallery title="Pool Testing" images={waterGallery} intro="BlueROV and WAM-V trials in the water." />

        <PhotoGallery title="UAV Flight Tests" images={uavGallery} intro="Field flights of the team's UAV and the full multi-platform fleet." />

        <PhotoGallery title="Simulation" images={simGallery} intro="Gazebo simulation of the maritime environment." />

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

export default RobotX;
