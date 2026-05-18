import HamburgerButton from "./HamburgerButton";
import NavBar from "./NavBar";
import NavMenu from "./NavMenu";
import { TranslateButton, LogoLink } from "@/components";
import { LEGAL_LINKS, NAV_LINKS } from "@/constants";

type NavBarNavMenuProps = {
  centeredLogo?: boolean;
};

const NavBarNavMenu: React.FC<NavBarNavMenuProps> = ({
  centeredLogo = true,
}) => {
  return (
    <nav
      className={`
        absolute z-40 flex justify-center h-nav-bar w-full pl-8 pr-4 pt-4
        de:px-10 de:pt-12
      `}
    >
      {/* Container */}
      <div
        className={`
          container-medium flex items-center gap-2 w-full
          ${centeredLogo ? "justify-center" : "justify-between"}
        `}
      >
        {/* Logo */}
        <LogoLink
          className={`
            z-40 w-16 h-24
            ${centeredLogo ? "de:hidden" : ""}
          `}
        />

        {/* Translate button (mobile) */}
        <TranslateButton className="z-40 flex ml-auto de:hidden" />

        {/* Hamburger button (mobile) */}
        <HamburgerButton className="z-40 flex de:hidden" />

        {/* Navigation menu (mobile) */}
        <NavMenu
          className="de:hidden"
          navLinks={NAV_LINKS}
          legalLinks={LEGAL_LINKS}
        />

        {/* Navigation bar (desktop) */}
        <NavBar
          className="hidden de:flex"
          centeredLogo={centeredLogo}
          links={NAV_LINKS}
        />
      </div>
    </nav>
  );
};

export default NavBarNavMenu;
