import Badge from "@/components/Badge";
import { Button } from "@/components/Button";
import Card from "@/components/Card";
import CrossIcon from "@/components/icons/CrossIcon";
import PlusIcon from "@/components/icons/PlusIcon";
import InputField from "@/components/InputField";
import Table from "@/components/Table";


export default function Page() {
  return (
    <main className="clinical-workspace space-y-6">
      <Button variant="primary">Book appointment</Button>
      <Button variant="secondary">Staff login</Button>
      <Button variant="outline">View history</Button>
      <Button variant="danger">Cancel visit</Button>
      <Button variant="primary" leftIcon={<PlusIcon />}>
        Register patient
      </Button>
      <Button variant="primary" disabled>
        Unavailable
      </Button>
      <Button variant="icon" aria-label="Close">
        <CrossIcon />
      </Button>
      <Card />
      <Badge />
      <InputField />
      <Table />
    </main>
  );
}
