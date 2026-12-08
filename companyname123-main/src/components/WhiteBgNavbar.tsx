import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { m as motion, AnimatePresence } from "framer-motion";
import { CaretDown, List, X, Phone, Envelope } from "@phosphor-icons/react";
import s from "./WhiteBgNavbar.module.css";
import { withClass } from "../utils/withClass";
import Logo from "./Logo";
import { useTranslation, useLocale } from "../i18n";
import LanguageSwitcher from "./LanguageSwitcher";

// Brand Color Variables
const BRAND_COLORS = {
  primary: "#005E96",
  secondary: "#44C8F5",
  highlight: "#7CCCBF",
  cta: "#A6CE39",
  background: "#002C3D",
  white: "#FFFFFF",
  whiteOpacity: {
    "90": "rgba(255, 255, 255, 0.9)",
    "80": "rgba(255, 255, 255, 0.8)",
    "75": "rgba(255, 255, 255, 0.75)",
    "60": "rgba(255, 255, 255, 0.6)",
    "50": "rgba(255, 255, 255, 0.5)",
    "40": "rgba(255, 255, 255, 0.4)",
    "30": "rgba(255, 255, 255, 0.3)",
    "20": "rgba(255, 255, 255, 0.2)",
    "10": "rgba(255, 255, 255, 0.1)",
    "05": "rgba(255, 255, 255, 0.05)",
    "03": "rgba(255, 255, 255, 0.03)",
  },
  secondaryOpacity: {
    "20": "rgba(68, 200, 245, 0.2)",
    "10": "rgba(68, 200, 245, 0.1)",
  },
  highlightOpacity: {
    "20": "rgba(124, 204, 191, 0.2)",
    "10": "rgba(124, 204, 191, 0.1)",
  },
  ctaOpacity: {
    "10": "rgba(166, 206, 57, 0.1)",
  },
  backgroundOpacity: {
    "80": "rgba(0, 44, 61, 0.8)",
  },
  blackOpacity: {
    "37": "rgba(0, 0, 0, 0.37)",
    "20": "rgba(0, 0, 0, 0.2)",
    "15": "rgba(0, 0, 0, 0.15)",
    "10": "rgba(0, 0, 0, 0.1)",
  },
};

// Typography Variables
const TYPOGRAPHY = {
  heading: '"Rubik", system-ui, sans-serif',
  body: '"Rubik", system-ui, sans-serif',
};

// Styled Components
const NavBar = withClass<'nav', { $scrolled: boolean }>('nav', s.navBar, { data: ['$scrolled'] });

const NavContainer = withClass('div', s.navContainer);

const VerticalSeparator = withClass<'div', { $scrolled: boolean }>('div', s.verticalSeparator, { data: ['$scrolled'] });

const NavLinks = withClass('div', s.navLinks);

const RightNavSection = withClass('div', s.rightNavSection);

const PhoneLink = withClass<'a', { $scrolled: boolean }>('a', s.phoneLink, { data: ['$scrolled'] });

const NavLink = withClass<typeof Link, { isActive?: boolean; hovered?: boolean; $scrolled: boolean }>(Link, s.navLink, { data: ['$scrolled', 'isActive', 'hovered'] });

const NavItem = withClass('div', s.navItem);

const NavItemButton = withClass<'button', { isActive?: boolean; hovered?: boolean; $scrolled: boolean }>('button', s.navItemButton, { data: ['$scrolled', 'isActive', 'hovered'] });

const DropdownMenu = withClass(motion.div, s.dropdownMenu);

const DropdownItem = withClass(Link, s.dropdownItem);

const DropdownSubItem = withClass(Link, s.dropdownSubItem);

const DropdownSection = withClass('div', s.dropdownSection);

const DropdownSectionTitleLink = withClass(Link, s.dropdownSectionTitleLink);

const NavButton = withClass(Link, s.navButton);

const MobileMenuButton = withClass<'button', { $scrolled: boolean }>('button', s.mobileMenuButton, { data: ['$scrolled'] });

const MobileMenu = withClass(motion.div, s.mobileMenu);

const MobileMenuOverlay = withClass(motion.div, s.mobileMenuOverlay);

const MobileNavItem = withClass('div', s.mobileNavItem);

const MobileNavLink = withClass<typeof Link, { isActive?: boolean }>(Link, s.mobileNavLink, { data: ['isActive'] });

const MobileNavButton = withClass('button', s.mobileNavButton);

const MobileSubMenu = withClass(motion.div, s.mobileSubMenu);

const MobileSubItem = withClass(Link, s.mobileSubItem);

const MobileSubSubItem = withClass(Link, s.mobileSubSubItem);

const MobileSubItemAnchor = withClass<typeof Link, { $hasChildren?: boolean }>(Link, s.mobileSubItemAnchor, { data: ['$hasChildren'] });

interface WhiteBgNavbarProps {
  basePath?: string;
}

const WhiteBgNavbar: React.FC<WhiteBgNavbarProps> = ({ basePath }) => {
  const location = useLocation();
  const { t } = useTranslation();
  const { localePath, isRTL } = useLocale();
  const currentBasePath = basePath || "";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const isMountedRef = useRef(false);

  // Derive nav items from translations
  const navItems = t.nav.items;
  const homeItem = navItems[0];
  const aboutItem = navItems[1];
  const solutionsItem = navItems[2];
  const impactItem = navItems[3];
  const contactItem = navItems[4];

  // Check if we're on the homepage
  const isHomePage =
    location.pathname === `${currentBasePath}/` ||
    location.pathname === currentBasePath;

  // Initialize scrolled state: false for homepage, true for all other pages
  const [scrolled, setScrolled] = useState(!isHomePage);

  useEffect(() => {
    // Only apply scroll logic on homepage
    if (!isHomePage) {
      setScrolled(true);
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    // Set initial scroll state
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage, location.pathname]);

  useEffect(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true;
      return;
    }
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.top = `-${window.scrollY}px`;
    } else {
      const scrollY = document.body.style.top;
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
      window.scrollTo(0, parseInt(scrollY || "0") * -1);
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
    };
  }, [isMobileMenuOpen]);

  const menuVariants = {
    closed: {
      x: isRTL ? "-100%" : "100%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    open: {
      x: "0%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
  };

  return (
    <>
      <NavBar $scrolled={scrolled}>
        <NavContainer>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ display: "flex", alignItems: "center" }}
          >
            <Link
              to={localePath("/")}
              aria-label="Hajz Telecom Co. Ltd. – Home"
              style={{
                padding: "0.1875rem 0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "clamp(8rem, 30vw, 14rem)",
                transition: "opacity 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              <Logo
                className="w-full h-full"
                scrolled={scrolled}
                textColorOverride={
                  scrolled ? BRAND_COLORS.primary : BRAND_COLORS.white
                }
              />
            </Link>
          </motion.div>
          <VerticalSeparator $scrolled={scrolled} />
          <NavLinks>
            <NavLink
              to={localePath("/")}
              isActive={
                location.pathname === `${currentBasePath}/` ||
                location.pathname === currentBasePath
              }
              hovered={hoverIndex === 0}
              $scrolled={scrolled}
              onMouseEnter={() => setHoverIndex(0)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              {homeItem.label}
            </NavLink>
            {/* About Us Dropdown */}
            <NavItem
              onMouseEnter={() => {
                setOpenDropdown("about");
                setHoverIndex(1);
              }}
              onMouseLeave={() => {
                setOpenDropdown(null);
                setHoverIndex(null);
              }}
            >
              <NavItemButton
                aria-expanded={openDropdown === "about"}
                onClick={() =>
                  setOpenDropdown(openDropdown === "about" ? null : "about")
                }
                isActive={location.pathname.startsWith(
                  `${currentBasePath}/about/overview`,
                )}
                hovered={hoverIndex === 1}
                $scrolled={scrolled}
              >
                {aboutItem.label}
                <CaretDown size={16} weight="bold" />
              </NavItemButton>
              <AnimatePresence>
                {openDropdown === "about" && (
                  <DropdownMenu
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {aboutItem.children?.map((child) => (
                      <DropdownSubItem
                        key={child.path}
                        to={localePath(child.path)}
                      >
                        {child.label}
                      </DropdownSubItem>
                    ))}
                  </DropdownMenu>
                )}
              </AnimatePresence>
            </NavItem>

            {/* What We Do Dropdown */}
            <NavItem
              onMouseEnter={() => {
                setOpenDropdown("what-we-do");
                setHoverIndex(2);
              }}
              onMouseLeave={() => {
                setOpenDropdown(null);
                setHoverIndex(null);
              }}
            >
              <NavItemButton
                aria-expanded={openDropdown === "what-we-do"}
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === "what-we-do" ? null : "what-we-do",
                  )
                }
                isActive={location.pathname.startsWith(
                  `${currentBasePath}/what-we-do`,
                )}
                hovered={hoverIndex === 2}
                $scrolled={scrolled}
              >
                {solutionsItem.label}
                <CaretDown size={16} weight="bold" />
              </NavItemButton>
              <AnimatePresence>
                {openDropdown === "what-we-do" && (
                  <DropdownMenu
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    style={{ minWidth: "280px" }}
                  >
                    {solutionsItem.children?.map((child) => (
                      <DropdownSection key={child.path}>
                        <DropdownSectionTitleLink
                          to={localePath(child.path)}
                        >
                          {child.label}
                        </DropdownSectionTitleLink>
                        {child.anchors?.map((anchor) => (
                          <DropdownSubItem
                            key={anchor.path}
                            to={localePath(anchor.path)}
                          >
                            {anchor.label}
                          </DropdownSubItem>
                        ))}
                      </DropdownSection>
                    ))}
                  </DropdownMenu>
                )}
              </AnimatePresence>
            </NavItem>

            {/* Our Impact Dropdown */}
            <NavItem
              onMouseEnter={() => {
                setOpenDropdown("our-impact");
                setHoverIndex(3);
              }}
              onMouseLeave={() => {
                setOpenDropdown(null);
                setHoverIndex(null);
              }}
            >
              <NavItemButton
                aria-expanded={openDropdown === "our-impact"}
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === "our-impact" ? null : "our-impact",
                  )
                }
                isActive={location.pathname.startsWith(
                  `${currentBasePath}/our-impact`,
                )}
                hovered={hoverIndex === 3}
                $scrolled={scrolled}
              >
                {impactItem.label}
                <CaretDown size={16} weight="bold" />
              </NavItemButton>
              <AnimatePresence>
                {openDropdown === "our-impact" && (
                  <DropdownMenu
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {impactItem.children?.map((child) => (
                      <DropdownItem key={child.path} to={localePath(child.path)}>
                        {child.label}
                      </DropdownItem>
                    ))}
                  </DropdownMenu>
                )}
              </AnimatePresence>
            </NavItem>
          </NavLinks>
          <RightNavSection>
            <LanguageSwitcher className={`text-sm font-medium ${scrolled ? 'text-[#005E96]' : 'text-white'} hover:text-[#44C8F5] transition-colors`} />
            <PhoneLink href="tel:+966114059419" $scrolled={scrolled}>
              <Phone size={16} weight="bold" />
              <span dir="ltr">{t.footer.contactInfo[1].text}</span>
            </PhoneLink>
            <NavButton to={localePath("/contact")}>
              <Envelope size={16} weight="bold" />
              <span>{contactItem.label}</span>
            </NavButton>
          </RightNavSection>
          <MobileMenuButton
            $scrolled={scrolled}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, scale: 0.8, rotate: -90 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} weight="bold" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, scale: 0.8, rotate: 90 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotate: -90 }}
                  transition={{ duration: 0.2 }}
                >
                  <List size={24} weight="bold" />
                </motion.div>
              )}
            </AnimatePresence>
          </MobileMenuButton>
        </NavContainer>
      </NavBar>
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <MobileMenuOverlay
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <MobileMenu
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
            >
              <MobileNavItem>
                <MobileNavLink
                  to={localePath("/")}
                  onClick={() => setIsMobileMenuOpen(false)}
                  isActive={
                    location.pathname === `${currentBasePath}/` ||
                    location.pathname === currentBasePath
                  }
                >
                  {homeItem.label}
                </MobileNavLink>
              </MobileNavItem>

              {/* About Us Mobile */}
              <MobileNavItem>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <MobileNavLink
                    to={localePath("/about")}
                    onClick={() => setIsMobileMenuOpen(false)}
                    isActive={location.pathname.startsWith(
                      `${currentBasePath}/about`,
                    )}
                    style={{ flex: 1 }}
                  >
                    {aboutItem.label}
                  </MobileNavLink>
                  <button
                    onClick={() =>
                      setOpenMobileMenu(
                        openMobileMenu === "about" ? null : "about",
                      )
                    }
                    style={{
                      padding: "0.65625rem 0.9375rem",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      color: `${BRAND_COLORS.primary}E6`,
                      flexShrink: 0,
                    }}
                    aria-label="Toggle About Us submenu"
                  >
                    <CaretDown
                      size={16}
                      weight="bold"
                      style={{
                        transform:
                          openMobileMenu === "about"
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                      }}
                    />
                  </button>
                </div>
                <AnimatePresence>
                  {openMobileMenu === "about" && (
                    <MobileSubMenu
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      {aboutItem.children?.map((child) => (
                        <MobileSubItemAnchor
                          key={child.path}
                          to={localePath(child.path)}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {child.label}
                        </MobileSubItemAnchor>
                      ))}
                    </MobileSubMenu>
                  )}
                </AnimatePresence>
              </MobileNavItem>

              {/* What We Do Mobile */}
              <MobileNavItem>
                <MobileNavButton
                  onClick={() =>
                    setOpenMobileMenu(
                      openMobileMenu === "what-we-do" ? null : "what-we-do",
                    )
                  }
                >
                  {solutionsItem.label}
                  <CaretDown
                    size={16}
                    weight="bold"
                    style={{
                      transform:
                        openMobileMenu === "what-we-do"
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                    }}
                  />
                </MobileNavButton>
                <AnimatePresence>
                  {openMobileMenu === "what-we-do" && (
                    <MobileSubMenu
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      {solutionsItem.children?.map((child) => (
                        <React.Fragment key={child.path}>
                          <MobileSubItemAnchor
                            to={localePath(child.path)}
                            onClick={() => setIsMobileMenuOpen(false)}
                            $hasChildren={!!(child.anchors && child.anchors.length > 0)}
                          >
                            {child.label}
                          </MobileSubItemAnchor>
                          {child.anchors?.map((anchor) => (
                            <MobileSubSubItem
                              key={anchor.path}
                              to={localePath(anchor.path)}
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {anchor.label}
                            </MobileSubSubItem>
                          ))}
                        </React.Fragment>
                      ))}
                    </MobileSubMenu>
                  )}
                </AnimatePresence>
              </MobileNavItem>

              {/* Our Impact Mobile */}
              <MobileNavItem>
                <MobileNavButton
                  onClick={() =>
                    setOpenMobileMenu(
                      openMobileMenu === "our-impact" ? null : "our-impact",
                    )
                  }
                >
                  {impactItem.label}
                  <CaretDown
                    size={16}
                    weight="bold"
                    style={{
                      transform:
                        openMobileMenu === "our-impact"
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                    }}
                  />
                </MobileNavButton>
                <AnimatePresence>
                  {openMobileMenu === "our-impact" && (
                    <MobileSubMenu
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      {impactItem.children?.map((child) => (
                        <MobileSubItem
                          key={child.path}
                          to={localePath(child.path)}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {child.label}
                        </MobileSubItem>
                      ))}
                    </MobileSubMenu>
                  )}
                </AnimatePresence>
              </MobileNavItem>
              <MobileNavItem
                style={{
                  marginTop: "1.25rem",
                  paddingTop: "1.25rem",
                  borderTop: `1px solid ${BRAND_COLORS.blackOpacity["10"]}`,
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.35 }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                  }}
                >
                  {/* Language Switcher */}
                  <LanguageSwitcher className="w-full py-2.5 px-3 text-center text-sm font-medium text-[#005E96] bg-[#005E960D] border border-[#005E961A] rounded-lg" />

                  {/* Phone */}
                  <a
                    href="tel:+966114059419"
                    style={{
                      width: "100%",
                      padding: "0.625rem 0.75rem",
                      backgroundColor: `${BRAND_COLORS.primary}0D`,
                      border: `1px solid ${BRAND_COLORS.primary}1A`,
                      color: BRAND_COLORS.primary,
                      borderRadius: "0.5rem",
                      fontFamily: TYPOGRAPHY.body,
                      fontSize: "0.9375rem",
                      fontWeight: 500,
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                      letterSpacing: "0.02em",
                    }}
                  >
                    <Phone size={16} weight="bold" />
                    <span dir="ltr">{t.footer.contactInfo[1].text}</span>
                  </a>

                  {/* Contact CTA */}
                  <Link
                    to={localePath("/contact")}
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      width: "100%",
                      padding: "0.625rem 0.75rem",
                      background: `linear-gradient(135deg, ${BRAND_COLORS.secondary}, ${BRAND_COLORS.cta})`,
                      color: BRAND_COLORS.white,
                      borderRadius: "0.5rem",
                      fontFamily: TYPOGRAPHY.body,
                      fontSize: "0.9375rem",
                      fontWeight: 600,
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                      transition: "all 0.3s ease",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    <Envelope size={16} weight="bold" />
                    {contactItem.label}
                  </Link>
                </motion.div>
              </MobileNavItem>

              {/* Logo watermark at bottom */}
              <div
                style={{
                  marginTop: "2rem",
                  paddingTop: "1.5rem",
                  borderTop: `1px solid ${BRAND_COLORS.blackOpacity["10"]}`,
                  textAlign: "center",
                }}
              >
                <Logo className="h-10 w-auto mx-auto opacity-40" />
              </div>
            </MobileMenu>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default WhiteBgNavbar;
