type Props = { label: string; title: string };

export const SectionHeading = ({ label, title }: Props) => {
  return (
    <div className="text-center">
      <p className="type-label-md uppercase text-primary">{label}</p>
      <h2 className="type-headline-lg mt-gutter-sm">{title}</h2>
    </div>
  );
};
