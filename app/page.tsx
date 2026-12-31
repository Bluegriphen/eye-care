"use client";

import { useState } from "react";
import Card from "@/components/Card";
import CrossIcon from "@/components/icons/CrossIcon";
import PlusIcon from "@/components/icons/PlusIcon";
import { FormField } from "@/components/ui/InputField";
import Table from "@/components/Table";
import { Button } from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";


export default function Page() {
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");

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
      <FormField
        id="patient-name"
        label="Patient name"
        placeholder="Enter patient name"
        value={patientName}
        onChange={(event) => setPatientName(event.target.value)}
      />
      <FormField
        id="patient-phone"
        label="Phone number"
        type="number"
        placeholder="Enter phone number"
        value={patientPhone}
        onChange={(event) => setPatientPhone(event.target.value)}
      />
      <Table />
    </main>
  );
}

