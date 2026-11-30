import { Link } from "react-router-dom";
import PhotoGallery, { GalleryImage } from "@/components/PhotoGallery";

const datasetGallery: GalleryImage[] = [
  {
    "src": "/images/TarLab/Captura de pantalla 2026-11-29 150651.png",
    "caption": "Plantation orthomosaic"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-11-01 11-52-04.png",
    "caption": "Dense-canopy orthomosaic"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-11-01 10-16-49.png",
    "caption": "Orthomosaic tiling grid"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-11-01 10-34-54.png",
    "caption": "Labeled regions over the orthomosaic"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-10-27 14-20-32.png",
    "caption": "Crown instance labels across the survey"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-11-01 11-26-35.png",
    "caption": "Crown instance labels"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-11-01 12-35-14.png",
    "caption": "Crown labels in dense canopy"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-11-03 20-26-32.png",
    "caption": "Synthetic labels at survey scale"
  },
  {
    "src": "/images/TarLab/Captura de pantalla 2026-11-29 150807.png",
    "caption": "Tiled dataset patches",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Captura de pantalla 2026-11-29 150824.png",
    "caption": "Raw tile and ground-truth labels",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-04-29 15-19-24.png",
    "caption": "Instance mask of a training tile",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-05-06 11-41-28.png",
    "caption": "UAV image tile"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-05-06 11-45-54.png",
    "caption": "UAV image tile"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-05-06 11-52-45.png",
    "caption": "UAV image tile"
  }
];

const modelGallery: GalleryImage[] = [
  {
    "src": "/images/TarLab/TarLab-Hero.png",
    "caption": "Input, ground truth, and predicted masks",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/TarLab-Hero3.png",
    "caption": "Image, probability map, mask, and overlay",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Captura de pantalla 2026-11-29 150844.png",
    "caption": "Image tile and predicted instance masks",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Captura de pantalla 2026-11-29 150900.png",
    "caption": "Model predictions on the TarLab dataset",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Captura de pantalla 2026-11-29 150910.png",
    "caption": "Model predictions on the NEON dataset",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Captura de pantalla 2026-11-29 150923.png",
    "caption": "Ground truth vs. DeepForest prediction",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Captura de pantalla 2026-11-29 151007.png",
    "caption": "Benchmark of pretrained models",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Captura de pantalla 2026-11-29 151213.png",
    "caption": "Pretrained detectors compared across tiles",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-06-29 09-22-29.png",
    "caption": "Benchmark result tables",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-04-29 15-01-27.png",
    "caption": "Input, ground truth, and overlay",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-04-29 15-02-38.png",
    "caption": "Probability map and binary prediction",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-04-29 15-06-46.png",
    "caption": "Prediction visualization",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-10-20 13-43-44.png",
    "caption": "SAM2 point prompts for crown refinement",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-10-20 13-45-34.png",
    "caption": "SAM2 raw vs. refined crown mask",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-10-20 13-45-50.png",
    "caption": "SAM2 raw vs. refined crown mask",
    "kind": "figure"
  },
  {
    "src": "/images/TarLab/Screenshot from 2026-10-20 13-46-10.png",
    "caption": "SAM2 raw vs. refined crown mask",
    "kind": "figure"
  }
];

const TarLab = () => {
  const technologies = [
    "Python",
    "PyTorch",
    "Computer Vision",
    "Deep Learning",
    "QGIS",
    "CloudCompare",
    "CHM",
    "UAV Imagery",
    "Instance Segmentation",
    "Semi-Supervised Learning",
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
            TarLab · Research Project
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Tree Crown Detection & Delineation from UAV Imagery
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Development and evaluation of machine-learning pipelines for
            individual tree crown detection and segmentation using
            high-resolution UAV imagery and geospatial data.
          </p>
        </div>

        {/* Hero */}
        <img
          src="/images/TarLab/Screenshot from 2026-11-01 05-36-27.png"
          alt="UAV orthomosaic of forest environment in Talca"
          className="w-full max-h-[520px] object-cover rounded-lg mb-16"
        />

        {/* Overview */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">
            <span className="text-accent">//</span> Overview
          </h2>

          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              My work at TarLab focuses on computer vision and machine learning
              for individual tree crown detection and delineation from
              high-resolution UAV imagery collected over forested areas in
              Talca, Chile.
            </p>

            <p>
              I initially worked on generating reliable training data by
              labeling individual tree crowns from drone surveys using
              semi-supervised annotation methods. I also learned and applied
              geospatial processing techniques to derive Canopy Height Models
              (CHMs) from the UAV surveys, combining image and elevation
              information to better characterize forest structure.
            </p>

            <p>
              The research then progressed toward evaluating pretrained
              machine-learning models on previously unseen UAV surveys,
              fine-tuning those models using our own annotated data, and
              comparing their ability to generalize to local forest
              conditions.
            </p>

            <p>
              A later stage of the work investigates whether synthetic labels
              generated through clustering and semi-supervised methods can be
              used to train segmentation models effectively, reducing the
              amount of manual annotation required for new datasets.
            </p>
          </div>
        </section>

        {/* Research Pipeline */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> Research Pipeline
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Annotation */}
            <div className="border border-border rounded-lg overflow-hidden">
              <img
                src="/images/TarLab/Screenshot from 2026-11-01 11-18-58.png"
                alt="Tree crown annotation from UAV imagery"
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <p className="text-accent font-mono text-sm mb-2">
                  DATASET CREATION
                </p>

                <h3 className="text-2xl font-semibold mb-3">
                  Tree Crown Annotation
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  Generated individual tree crown labels from UAV imagery using
                  semi-supervised annotation techniques, creating datasets for
                  training and evaluating instance-segmentation models.
                </p>
              </div>
            </div>

            {/* CHM */}
            <div className="border border-border rounded-lg overflow-hidden">
              <img
                src="/images/TarLab/Screenshot from 2026-05-06 11-43-09.png"
                alt="Canopy Height Model generated from UAV survey"
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <p className="text-accent font-mono text-sm mb-2">
                  GEOSPATIAL PROCESSING
                </p>

                <h3 className="text-2xl font-semibold mb-3">
                  Canopy Height Models
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  Processed UAV survey data to obtain Canopy Height Models
                  (CHMs), learning and applying geospatial workflows for the
                  characterization and analysis of forest structure.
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

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Dataset Preparation & Annotation
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                I prepared UAV-derived imagery for machine-learning
                experiments by generating individual tree crown annotations
                and organizing the data into reproducible training,
                validation, and testing datasets. Semi-supervised methods were
                used to accelerate the labeling process while maintaining the
                spatial consistency required for instance-level evaluation.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Geospatial Processing & CHM Generation
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                I learned and applied geospatial processing workflows to the
                UAV surveys, including the generation and analysis of Canopy
                Height Models. These products provide structural information
                about vegetation height and complement the RGB imagery used
                for tree crown analysis.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Pretrained Model Benchmarking
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                I evaluated pretrained tree-detection and
                instance-segmentation models on UAV surveys that were not part
                of their original training distributions. The objective was
                to quantify how well existing approaches generalize to new
                forest environments and identify their main failure modes.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Fine-Tuning & Model Adaptation
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                Using the manually and semi-automatically generated labels, I
                fine-tuned pretrained models on our local UAV datasets and
                evaluated their performance after domain adaptation. The
                resulting experiments allow direct comparison between
                out-of-the-box pretrained models and models adapted to the
                characteristics of the target forest environment.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Synthetic Labels & Semi-Supervised Training
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                I also investigated training strategies based on synthetic
                annotations produced by clustering-based and semi-supervised
                methods. The goal is to determine whether automatically
                generated labels can provide sufficient supervision for model
                training while reducing the cost and time associated with
                manual tree crown annotation.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Evaluation
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                Model performance was analyzed using object-detection and
                instance-segmentation metrics, allowing the different
                pretrained, fine-tuned, and synthetic-label approaches to be
                compared under a common evaluation framework.
              </p>
            </div>

          </div>
        </section>

        {/* Research Objective */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> Research Objective
          </h2>

          <div className="border border-border rounded-lg p-7">
            <p className="text-accent font-mono text-sm mb-3">
              MODEL GENERALIZATION & DATA EFFICIENCY
            </p>

            <h3 className="text-2xl font-semibold mb-4">
              Adapting Tree Crown Models to New UAV Surveys
            </h3>

            <p className="text-muted-foreground leading-relaxed mb-4">
              A central objective of this work is to understand how well
              existing tree crown detection and segmentation methods transfer
              to previously unseen forest environments and how much their
              performance can be improved through fine-tuning with local data.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              The synthetic-label experiments further investigate whether
              semi-supervised approaches can reduce dependence on costly manual
              annotations while preserving useful segmentation performance.
            </p>
          </div>
        </section>

        {/* Publication */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">
            <span className="text-accent">//</span> Publication
          </h2>

          <div className="border border-border rounded-lg p-7">
            <p className="text-accent font-mono text-sm mb-3">
              MANUSCRIPT IN PREPARATION
            </p>

            <p className="text-lg font-semibold leading-relaxed">
              Assessment of Light Environment Conditions for Reconstruction
              of Multispectral Images by Conditional Adversarial Networks
            </p>
          </div>
        </section>

        <PhotoGallery title="Dataset & Annotation" images={datasetGallery} intro="Orthomosaics, tiling, and crown labels created for training and evaluation." />

        <PhotoGallery title="Models & Results" images={modelGallery} intro="Benchmarking pretrained detectors, fine-tuned segmentation, and SAM2-based label refinement." />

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

        {/* Gallery */}
        <section>
          <h2 className="text-3xl font-bold mb-8">
            <span className="text-accent">//</span> Gallery
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <img
              src="/images/TarLab/Captura de pantalla 2026-11-29 150756.png"
              alt="UAV orthomosaic used for tree crown analysis"
              className="rounded-lg w-full h-80 object-cover"
            />

            <img
              src="/images/TarLab/Screenshot from 2026-11-01 10-11-35.png"
              alt="Individual tree crown annotations"
              className="rounded-lg w-full h-80 object-cover"
            />

            <img
              src="/images/TarLab/Captura de pantalla 2026-11-29 150832.png"
              alt="UAV image tile and ground-truth crown labels"
              className="rounded-lg w-full h-80 object-cover"
            />

            <img
              src="/images/TarLab/Screenshot from 2026-04-23 21-56-02.png"
              alt="Tree crown segmentation model predictions"
              className="rounded-lg w-full h-80 object-cover"
            />

          </div>
        </section>

      </div>
    </main>
  );
};

export default TarLab;
