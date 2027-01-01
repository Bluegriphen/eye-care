import Image from "next/image";
import Link from "next/link";
import heroImage from "@/public/images/Modern slit-lamp biomicroscope inside Drishti Eye Care examination room.svg";
import { Stars } from "../icons/Star";
import { BadgeCheck } from "../icons/BadgeCheck";
import { Button } from "../ui/Button";
import { ArrowRight } from "../icons/ArrowRight";
import { Calander } from "../icons/Calander";
const avatars = [
  { initials: "AK", style: "bg-primary text-on-primary" },
  { initials: "MN", style: "bg-secondary text-on-secondary" },
  { initials: "PV", style: "bg-primary-container text-on-primary-container" },
];

export default function Hero() {
  return (
    <section className="bg-surface-container-low w-full border-b border-outline-variant">
      <div className="clinical-workspace">
        <div className="clinical-grid-12 items-center pt-2 pb-20">
          {/* Left: text */}
          <div className="lg:col-span-6">
            <p className="type-label-md inline-flex items-center gap-gutter-sm rounded-full bg-primary-container px-gutter-md py-1 text-on-primary-container">
              <BadgeCheck />
              NABH Accredited Eye Clinic · Bandra West, Mumbai
            </p>

            <h1 className="type-display-lg-mobile lg:type-display-lg mt-gutter-lg">
              Modern eye care,
              <span className="block text-primary">simplified</span>
            </h1>

            <p className="type-body-lg mt-gutter-lg max-w-xl text-on-surface-variant">
              Compassionate ophthalmology care with digital refraction records,
              slit-lamp diagnostics, and instant online prescriptions for your
              entire family.
            </p>

            <div className="mt-gutter-lg flex flex-col gap-gutter-md sm:flex-row">
              <Button>
                <Calander /> Book an appointment
              </Button>
              <Button variant="secondary">
                Staff login <ArrowRight />
              </Button>
            </div>

            <div className="mt-gutter-xl flex items-center gap-gutter-md">
              <div className="flex -space-x-2" aria-hidden>
                {avatars.map((a) => (
                  <span
                    key={a.initials}
                    className={`type-label-md flex size-8 items-center justify-center rounded-full border-2 border-surface-container-lowest ${a.style}`}
                  >
                    {a.initials}
                  </span>
                ))}
              </div>

              <div>
                <div className="flex items-center gap-gutter-xs text-warning">
                  {Array.from({ length: 5 }).map((_, i) => (
                    // <Star key={i} className="size-4 fill-current" aria-hidden />
                    <Stars key={i} />
                  ))}
                  <span className="type-mono-md ml-gutter-xs text-on-surface">
                    4.9 / 5.0
                  </span>
                </div>
                <p className="type-label-md text-on-surface-variant">
                  Trusted by 14,000+ patients across Mumbai
                </p>
              </div>
            </div>
          </div>

          {/* Right: image */}
          <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-sm lg:col-span-6">
            <div className="relative aspect-[12/7] overflow-hidden rounded-default">
              <Image
                src={heroImage}
                alt="Slit lamp and examination chair in the clinic"
                fill
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
