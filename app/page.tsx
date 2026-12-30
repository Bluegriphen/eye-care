import Button from "@/components/ui/Button";


export default function Home() {
  return (
    <main>
      <h1>Button Variants</h1>

      <Button>Book appointment</Button>

      <Button variant="outline">
        Staff login
      </Button>

      <Button variant="ghost">
        View history
      </Button>

      <Button variant="danger">
        Cancel visit
      </Button>

      <Button disabled>
        Unavailable
      </Button>
    </main>
  );
}
