// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { Button } from "../ui/Button";
// import Calander from "../ui/Calander";

// const NAV_LINKS = [
//   { label: "Home", href: "/" },
//   { label: "Services", href: "/#services" },
//   { label: "Our doctors", href: "/#doctors" },
//   { label: "About us", href: "/#about" },
//   { label: "Reviews", href: "/#reviews" },
//   { label: "Contact", href: "/#contact" },
// ];

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <header className="">
//       <nav
//         aria-label="Primary navigation"
//         className="mx-auto flex bg-black items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8"
//       >
//         {/* Brand Logo */}
//         <Link
//           href="/"
//           className="flex shrink-0 items-center gap-2.5"
//           onClick={() => setMenuOpen(false)}
//         >
//           <Image
//             src="/Background.svg"
//             alt="Eye Care Ophthalmology & Vision Centre logo"
//             width={36}
//             height={36}
//             className="h-9 w-9 shrink-0 rounded-lg object-contain"
//             priority
//           />
//           <div className="flex flex-col leading-tight">
//             <span className="font-outfit text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
//               Eye Care
//             </span>
//             <span className="hidden text-[11px] font-medium text-[var(--text-muted)] xs:block sm:text-xs">
//               Ophthalmology &amp; Vision Centre
//             </span>
//           </div>
//         </Link>

//         {/* Desktop Navigation Links */}
//         <div className="hidden items-center gap-5 md:flex lg:gap-[24px]">
//           {NAV_LINKS.map((item) => (
//             <Link key={item.label} href={item.href} className="nav-link">
//               {item.label}
//             </Link>
//           ))}
//         </div>

//         {/* Desktop Action Buttons */}
//         <div className="hidden shrink-0 items-center gap-2.5 md:flex">
//           <Button variant="secondary" className="whitespace-nowrap text-sm">
//             Staff login
//           </Button>
//           <Button className="inline-flex items-center gap-2 whitespace-nowrap text-sm">
//             <Calander  />
//             <span>Book an appointment</span>
//           </Button>
//         </div>

//         {/* Mobile Menu Toggle */}
//         <button
//           type="button"
//           aria-expanded={menuOpen}
//           aria-controls="mobile-nav-drawer"
//           aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
//           onClick={() => setMenuOpen((prev) => !prev)}
//           className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition hover:bg-slate-200/70 md:hidden"
//         >
//           {menuOpen ? (
//             <svg
//               className="h-5 w-5"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth={2}
//               aria-hidden="true"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           ) : (
//             <svg
//               className="h-5 w-5"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth={2}
//               aria-hidden="true"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           )}
//         </button>
//       </nav>

//       {/* Mobile Drawer */}
//       {menuOpen && (
//         <div
//           id="mobile-nav-drawer"
//           className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 md:hidden"
//         >
//           <div className="flex flex-col gap-3">
//             {NAV_LINKS.map((item) => (
//               <Link
//                 key={item.label}
//                 href={item.href}
//                 onClick={() => setMenuOpen(false)}
//                 className="nav-link rounded-md px-2 py-1.5 text-base"
//               >
//                 {item.label}
//               </Link>
//             ))}
//           </div>

//           <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--border-subtle)] pt-4 sm:flex-row">
//             <Button
//               variant="secondary"
//               className="w-full justify-center text-sm"
//               onClick={() => setMenuOpen(false)}
//             >
//               Staff login
//             </Button>
//             <Button
//               className="inline-flex w-full items-center justify-center gap-2 text-sm"
//               onClick={() => setMenuOpen(false)}
//             >
//               <Calander />
//               <span>Book an appointment</span>
//             </Button>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Navbar;

import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [{ label: "Home", href: "/" }];

const Navbar = () => {
  return (
    <header className="w-full ">
      <nav className="clinical-workspace flex justify-between">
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
        <div></div>

        <div>swdw</div>
      </nav>
    </header>
  );
};
export default Navbar;
