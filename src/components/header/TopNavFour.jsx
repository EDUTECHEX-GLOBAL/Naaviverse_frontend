import React, { Fragment, useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import SearchModal from "../search-modal/SearchModal";
import ThemeMainMenu from "./ThemeMainMenu";
import Naavi from "../../assets/images/logo/naavi_final_logo2.png";
import SideTogglePanel from "./SideToggler";
import "./topnav.scss";

const TopNavFour = () => {
  const [navbar, setNavbar] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalIsOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);

  const navigate = useNavigate();
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Sticky navbar
  useEffect(() => {
    const toggleMenu = () => setNavbar(window.scrollY >= 68);
    window.addEventListener("scroll", toggleMenu);
    return () => window.removeEventListener("scroll", toggleMenu);
  }, []);

  // Responsive check
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 992);
      if (window.innerWidth >= 992) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const openSidebar = () => setSidebarOpen(true);
  const closeSidebar = () => setSidebarOpen(false);
  const closeModal = () => setIsOpen(false);

  return (
    <Fragment>
      <SearchModal
        isOpen={modalIsOpen}
        onClick={closeModal}
        bgColor="bg-three"
      />

      <header
        className={`theme-main-menu sticky-menu theme-menu-four ${
          navbar ? "fixed" : ""
        }`}
      >
        <div className="container">
          <div className="inner-content d-flex align-items-center justify-content-between">

            {/* LOGO */}
            <Link to="/" className="logo">
              <img src={Naavi} alt="Logo" width={150} />
            </Link>

            {/* DESKTOP MENU */}
            {!isMobile && (
              <nav className="navbar navbar-expand-lg">
                <ThemeMainMenu />
              </nav>
            )}

            {/* DESKTOP: green hamburger → opens SideTogglePanel */}
            {!isMobile && (
              <button className="menu-icon-btn menu-icon-btn1" onClick={openSidebar}>
                <span className="menu-icon-custom">
                  <span className="bar" />
                  <span className="bar" />
                  <span className="bar" />
                </span>
              </button>
            )}

            {/* MOBILE: hamburger → toggles inline menu */}
            {isMobile && (
              <button
                className="menu-icon-btn menu-icon-btn1"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <span className="menu-icon-custom">
                  {mobileMenuOpen ? (
                    // X icon when open
                    <span style={{
                      fontSize: "22px",
                      fontWeight: "bold",
                      lineHeight: 1,
                      color: "white"
                    }}>✕</span>
                  ) : (
                    <>
                      <span className="bar" />
                      <span className="bar" />
                      <span className="bar" />
                    </>
                  )}
                </span>
              </button>
            )}

          </div>
        </div>

        {/* MOBILE INLINE MENU — drops below navbar */}
        {isMobile && mobileMenuOpen && (
          <div className="mobile-inline-menu">
            <SideTogglePanel
              isOpen={true}
              onClose={() => setMobileMenuOpen(false)}
              isMobile={true}
              inline={true}
            />
          </div>
        )}
      </header>

      {/* DESKTOP SIDE PANEL ONLY */}
      {!isMobile && (
        <SideTogglePanel
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
          isMobile={false}
        />
      )}
    </Fragment>


  );
};

export default TopNavFour;