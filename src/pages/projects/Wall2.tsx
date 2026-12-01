import { Link } from "react-router-dom";
import { Github } from "lucide-react";
import PhotoGallery, { GalleryImage } from "@/components/PhotoGallery";

const buildGallery: GalleryImage[] = [
  {
    "src": "/images/wall2/wall6.jpeg",
    "caption": "Chassis CAD model with motors and electronics"
  },
  {
    "src": "/images/wall2/Wall2Construction.jpeg",
    "caption": "Wiring the motor drivers, controllers, and power system"
  },
  {
    "src": "/images/wall2/wall1.jpeg",
    "caption": "Assembled robot with collection bin and gripper arm"
  }
];

const testGallery: GalleryImage[] = [
  {
    "src": "/images/wall2/wall2.jpeg",
    "caption": "Arm reaching down to pick up a face mask"
  },
  {
    "src": "/images/wall2/wall3.jpeg",
    "caption": "Robot approaching a mask on the floor"
  },
  {
    "src": "/images/wall2/wall4.jpeg",
    "caption": "Gripper lifting a collected face mask"
  },
  {
    "src": "/images/wall2/wall5.jpeg",
    "caption": "Moving the mask toward the onboard bin"
  }
];

const Wall2 = () => {
  const technologies = [
    "Python",
    "OpenCV",
    "Arduino",
    "ESP32",
    "Raspberry Pi",
    "PID Control",
    "Fusion 360",
    "Inventor",
    "KiCad",
    "3D Printing",
    "Laser Cutting",
  ];

  const subsystems = [
    {
      tag: "PERCEPTION",
      title: "Vision-Based Detection",
      text: "A webcam connected to a Raspberry Pi 4 runs a Python and OpenCV pipeline that detects discarded face masks and guides the robot toward them.",
    },
    {
      tag: "LOCOMOTION",
      title: "Closed-Loop Drive",
      text: "Four 12 V DC motors with encoders driven by L298N H-bridges. An ESP32 reads the encoders while an Arduino Mega closes the speed loop with PID control.",
    },
    {
      tag: "MANIPULATION",
      title: "Servo Gripper Arm",
      text: "A 3D-printed arm actuated by MG995 servos picks up the mask and drops it into the onboard collection bin.",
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
            2022 · University Project · Mobile Manipulation
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Wall2 — Face Mask Collector Robot
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            An autonomous mobile robot designed and built to find and collect
            discarded face masks around the university campus after pandemic
            restrictions were lifted.
          </p>

          <a
            href="https://github.com/mbflores3/Wall2---Face-Mask-Collector"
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
          src="/images/wall2/wall1.jpeg"
          alt="Wall2 face mask collector robot"
          className="w-full max-h-[520px] object-cover rounded-lg mb-16"
        />

        {/* Overview */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">
            <span className="text-accent">//</span> Overview
          </h2>

          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Wall2 is a four-wheeled mobile manipulator built from scratch
              to tackle a very visible problem on campus: face masks left on
              the ground. The robot detects a mask with its camera, drives up
              to it, picks it up with a servo-actuated gripper arm, and stores
              it in an onboard bin.
            </p>

            <p>
              The project covered the full robot development cycle: CAD design
              of the chassis and arm, laser-cut MDF structure and 3D-printed
              housings, custom perfboard electronics, embedded motor control,
              and the high-level computer-vision software.
            </p>
          </div>
        </section>

        {/* Subsystems */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> System Architecture
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {subsystems.map((s) => (
              <div key={s.title} className="border border-border rounded-lg p-6">
                <p className="text-accent font-mono text-sm mb-2">{s.tag}</p>
                <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Work */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> Technical Work
          </h2>

          <div className="space-y-10">
            <div>
              <h3 className="text-xl font-semibold mb-3">
                Mechanical Design & Fabrication
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                The two-level chassis was laser cut from 6 mm MDF, with
                3D-printed PLA housings for the motors, H-bridges, Arduino Mega,
                and batteries. The gripper arm and its servo mounts were
                designed in CAD and printed in PLA.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Electronics & Power
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                The drive motors are powered through two L298N H-bridges,
                isolated from the logic with PC817 optocouplers on custom
                perfboard PCBs. Separate LiPo batteries and step-down
                regulators supply the motors, servos, and computers, and an
                ADXL345 IMU and HC-SR04 sonar complement the camera.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Embedded Control & Software
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Control is split across three boards: the ESP32 reads the wheel
                encoders, the Arduino Mega runs the motor and servo control
                loops, and the Raspberry Pi runs the Python/OpenCV detection
                software, sending commands to the Arduino over serial.
              </p>
            </div>
          </div>
        </section>

        <PhotoGallery title="Design & Build" images={buildGallery} intro="From the CAD model to the wired and assembled robot." />

        <PhotoGallery title="Collection Tests" images={testGallery} intro="Wall2 detecting and picking up face masks during indoor tests." />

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

export default Wall2;
