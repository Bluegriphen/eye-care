import { ArrowRight } from "../icons/ArrowRight";
import { BriefcaseMedical } from "../icons/BriefcaseModical";
import { Circle } from "../icons/Circle";
import { Droplet } from "../icons/Droplet";
import { Eye } from "../icons/Eye";
import { Glasses } from "../icons/Glasses";
import { ScanEye } from "../icons/ScanEye";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { SectionHeading } from "../ui/SectionHeading";

const blue = "bg-secondary-container text-on-secondary-container";
const teal = "bg-primary-container text-on-primary-container";

export const services = [
  {
    title: "Comprehensive Eye Exams",
    description:
      "Thorough visual acuity, refraction, and intraocular pressure checks to protect your sight.",
    icon: Eye,
    iconStyle: blue,
  },
  {
    title: "Spectacles & Precision Lenses",
    description:
      "Accurate digital spectacle prescriptions with anti-reflective and progressive lens options.",
    icon: Glasses,
    iconStyle: teal,
  },
  {
    title: "Contact Lens Fittings",
    description:
      "Corneal curvature mapping and comfortable daily or toric contact lens trials.",
    icon: Circle,
    iconStyle: blue,
  },
  {
    title: "Cataract Evaluation",
    description:
      "Micro-incision phacoemulsification assessment and personalized IOL lens counseling.",
    icon: BriefcaseMedical,
    iconStyle: teal,
  },
  {
    title: "Retina & Diabetic Screening",
    description:
      "Dilated fundus examination and macular health monitoring for long-term protection.",
    icon: ScanEye,
    iconStyle: blue,
  },
  {
    title: "Dry Eye & Digital Strain",
    description:
      "Targeted tear-film evaluation and relief plans for screen-related eye fatigue.",
    icon: Droplet,
    iconStyle: teal,
  },
];
export const Services = () => {
  return (
    <section id="services" className="clinical-workspace">
      <div className="py-gutter-lg">
        <SectionHeading
          label="Our Services"
          title="Comprehensive Eye Care for You & Your Family"
        />

        <ul className="mt-gutter-xl grid gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card
              as="li"
              key={index}
              className="rounded-default border border-outline-variant bg-surface-container-lowest p-gutter-lg text-center"
            >
              <span
                className={`mx-auto flex size-11 items-center justify-center rounded-full ${service.iconStyle}`}
              >
                <service.icon aria-label={service.title} />
              </span>
              <h3 className="type-title-md mt-gutter-md">{service.title}</h3>
              <p className="type-body-md mt-gutter-sm text-on-surface-variant">
                {service.description}
              </p>
            </Card>
          ))}
        </ul>

        <div className="mt-gutter-xl text-center">
          <Button>
            Meet Our Experts <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
};
