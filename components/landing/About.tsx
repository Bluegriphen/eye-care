import Photo from "@/public/images/Ophthalmology diagnostic suite with digital phoropter and visual acuity chart.svg";
import Image from "next/image";
import { RightIcon } from "../icons/RigtIcon";
import { Button } from "../ui/Button";
import { ArrowRight } from "../icons/ArrowRight";
const points = [
  "Comprehensive eye care for children, adults, and seniors",
  "Structured digital refraction, IOP, and slit-lamp records",
  "Instant online visit summaries and downloadable PDF prescriptions",
  "Minimal wait times with live front-desk queue coordination",
];

export const About = () => {
  return (
    <section
      id="about"
      className="mt-gutter-lg border-y border-outline-variant bg-surface-container-lowest"
    >
      <div className="clinical-workspace">
        <div className="clinical-grid-12 items-center py-gutter-lg">
          {/* left: image  */}
          <div className="relative aspect-[7/4] overflow-hidden rounded-lg border border-outline-variant lg:col-span-6">
            <Image
              src={Photo}
              alt="Eye examination room with chair and vision chart"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* Right :text */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <p className="type-label-md uppercase text-primary">About Us</p>
            <h2 className="type-headline-md">
              Trusted Eye Care in Your Community
            </h2>
            <p className="type-body-lg text-on-surface-variant">
              At Eye Care, our mission is to deliver clear, unhurried clinical
              consultations backed by structured digital health records, so
              receptionst, doctors,and patients stay aligned at every step.
            </p>

            <ul className="space-y-2">
              {points.map((point, index) => (
                <li key={index} className="flex items-start gap-2">
                  <RightIcon /> {point}
                </li>
              ))}
            </ul>
            <div>
              <Button>
                Explore our specialist <ArrowRight />{" "}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
