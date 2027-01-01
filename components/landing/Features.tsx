import { ClipboardPen } from "../icons/ClipboardPen";
import { Clock } from "../icons/Clock";
import { Microscope } from "../icons/Microscope";
import { Stethoscope } from "../icons/Stethoscope";
import { Card } from "../ui/Card";

const features = [
  {
    title: "Experienced Specialists",
    description: "Fellowship-trained retina, cataract, and glaucoma surgeons.",
    icon: Stethoscope,
  },
  {
    title: "Advanced Diagnostics",
    description: "Digital refraction, slit-lamp imaging, and OCT scanning.",
    icon: Microscope,
  },
  {
    title: "Convenient Appointments",
    description: "Same-day slot booking with live clinic queue tracking.",
    icon: Clock,
  },
  {
    title: "Online Health Records",
    description: "Plain-language visit summaries and PDF prescriptions.",
    icon: ClipboardPen,
  },
];
export const Feature = () => {
  return (
    <section className="clinical-workspace relative -mt-16 py-0">
      <ul className="grid gap-px overflow-hidden rounded-default border border-outline-variant sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <Card
            as="li"
            key={index}
            className="bg-surface-container-lowest p-gutter-lg text-center"
          >
            <span className="mx-auto flex size-10 items-center justify-center rounded-full ">
              <feature.icon />
            </span>

            <h2 className="type-title-md mt-gutter-md">{feature.title}</h2>
            <p className="type-body-md mt-gutter-sm text-on-surface-variant">
              {feature.description}
            </p>
          </Card>
        ))}
      </ul>
    </section>
  );
};
