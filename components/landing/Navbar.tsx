import Link from "next/link";
import Image from "next/image";
import { Button } from "../ui/Button";
import { Calander } from "../icons/Calander";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#service" },
  { label: "Our doctors", href: "/#doctors" },
  { label: "About us", href: "/#about" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

const Navbar = () => {
  return (
    <header className="w-full border-b-2 border-surface-container-low bg-surface-container-lowest">
      <nav
        arial-label="Primary navigation"
        className="clinical-workspace flex justify-between"
      >
        {/* Brand Logo */}
        <Link href="/" className="flex shrink-0 gap-2 items-center">
          <Image
            src="./Background.svg"
            alt="Eye care Ophthamology & Vision"
            width={36}
            height={36}
            property=""
          />
          <div className="flex flex-col gap-0">
            <span className="font-outfit text-[18px] font-semibold">
              Eye Care
            </span>
            <span className="text-[12px] text-on-surface-variant font-medium">
              Ophthamology & Vision Center
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links  */}
        <div className="hidden items-center gap-5 md:flex lg:gap-[24px]">
          {NAV_LINKS.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop Action Buttons  */}
        <div className="flex items-center gap-4">
          <Button variant="secondary">Staff login</Button>
          <Button className="flex items-center">
            <Calander />
            <span>Book an appointment</span>
          </Button>
        </div>
      </nav>
    </header>
  );
};
export default Navbar;
