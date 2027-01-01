import { CalanderCheck, CalanderTwo } from "../icons/Calander";
import { Phone } from "../icons/Phone";
import { Button } from "../ui/Button";
import Photo from "@/public/images/Calm modern reception desk and waiting lounge at Drishti Eye Care.svg";
import Image from "next/image";
export const AppointmentCta = () => {
  return (
    <section className="clinical-workspace ">
      <div className="grid overflow-hidden rounded-lg bg-primary text-on-primary lg:grid-cols-12">
        {/* left : text */}
        <div className="flex flex-col justify-center p-gutter-xl  lg:col-span-7 lg:p-section">
          <div className="flex items-center gap-gutter-sm">
            <span className="flex size-10 shrink-0 items-center rounded-sm justify-center bg-surface-container-lowest text-primary">
              <CalanderCheck className="size-5" aria-hidden />
            </span>
            <h2 className="type-headline-lg">
              Schedule Your Appointment Today
            </h2>
          </div>

          <p className="type-body-lg mt-gutter-md max-w-xl">
            Walk-in slots and scheduled consultations are open Monday through
            Saturday. Book online in under a minute.
          </p>
          <div className="mt-gutter-lg flex flex-col gap-gutter-md sm:flex-row sm:items-center">
            <Button className="bg-white text-primary">
              Book an Appointment <CalanderTwo />{" "}
            </Button>
            <Button>
              {" "}
              <Phone />
              +91 22 2640 8190
            </Button>
          </div>
        </div>

        {/* Right:Image  */}
        <div className="relative min-h-14 lg:col-span-5">
          <Image
            src={Photo}
            alt="Reception and waiting are of the clinic"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};
