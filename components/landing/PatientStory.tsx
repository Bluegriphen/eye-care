import { DoubleCotation } from "../icons/DoubleCotation";
import { SectionHeading } from "../ui/SectionHeading";

const PatientInfo = [
  {
    name: "Aarav Kulkarni",
    location: "Bandra West, Mumbai",
    desc: "The team at Eye Care provided exceptional service and care. I couldn't be happier with my new glasses!",
  },
  {
    name: "Priya Venkataraman",
    location: "Andheri East, Mumbai",
    desc: "The front-desk check-in took less than two minutes. The examination suite is spotless, calm, and run with genuine care for senior patients.",
  },
  {
    name: "Rahul Sharma",
    location: "Juhu, Mumbai",
    desc: "I was impressed by the professionalism and attention to detail at Eye Care. They truly care about their patients' vision and comfort.",
  },
];
export const PatientStory = () => {
  return (
    <section className="clinical-workspace">
      <div className="py-gutter-lg">
        <SectionHeading
          label="Patient Stories"
          title="What Our Patients Are Saying"
        />
        <div className="flex gap-[24px]">
          {PatientInfo.map((patient, index) => (
            <div
              key={index}
              className="bg-on-primary border border-outline-variant p-gutter-lg rounded-default"
            >
              <DoubleCotation />
              <p className="type-body-md text-on-surface-variant">
                "{patient.desc}"
              </p>
              <div className="flex items-center gap-gutter-md mt-gutter-lg">
                <span className="bg-primary-container text-primary rounded-full w-10 h-10 flex items-center justify-center font-bold">
                  {patient.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <div className="flex flex-col">
                  <span className="type-body-lg font-bold text-on-surface">
                    {patient.name}
                  </span>
                  <span className="type-body-sm text-on-surface-variant">
                    {patient.location}
                  </span>
                </div>
              </div>{" "}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
