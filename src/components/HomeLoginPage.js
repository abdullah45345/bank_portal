"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import MessageModal from "@/components/MessageModal";
import styles from "@/components/HomeLoginPage.module.css";

export default function HomeLoginPage({ initialUsername = "", initialPassword = "" }) {
  const router = useRouter();
  const [activePrimary, setActivePrimary] = useState("business");
  const [username, setUsername] = useState(initialUsername);
  const [password, setPassword] = useState(initialPassword);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [timeGreeting, setTimeGreeting] = useState("Good evening");
  const [isHelpMenuOpen, setIsHelpMenuOpen] = useState(false);
  const [isFindLocationOpen, setIsFindLocationOpen] = useState(false);
  const [isQuickHelpOpen, setIsQuickHelpOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeBusinessMega, setActiveBusinessMega] = useState(null);
  const [helpOverlayTop, setHelpOverlayTop] = useState(0);
  const helpMenuRef = useRef(null);
  const secondaryNavRef = useRef(null);
  const businessMegaTimerRef = useRef(null);

  const isBusiness = activePrimary === "business";
  const isPersonal = activePrimary === "personal";
  const isInvesting = activePrimary === "investing";
  const isAbout = activePrimary === "about";
  const isCommercial = activePrimary === "commercial";
  const isCorporate = activePrimary === "corporate";
  const isEnterprise = isCommercial || isCorporate;

  const popularSearches = ["appointment", "routing number", "wire transfer", "mortgage", "Zelle\u00ae"];

  const checkingServiceLinks = [
    ["Manage accounts", "Treasury Management Services"],
    ["Transfer and pay", "Switch to Wells Fargo"],
  ];

  const checkingToolsLinks = [
    ["What you need to open a business account", "Wells Fargo Mobile app"],
    ["Business checking and savings FAQs", "Wells Fargo Business Online"],
    ["Business Resources", "Security and fraud"],
  ];

  const savingsServiceLinks = [["Compare business savings accounts", "Switch to Wells Fargo"]];

  const savingsToolsLinks = [
    ["What you need to open a business account", "Wells Fargo Mobile app"],
    ["Business checking and savings FAQs", "Wells Fargo Business Online"],
    ["Security and fraud", ""],
  ];

  const creditToolsLinks = [
    ["Wells Fargo Mobile app", "Wells Fargo Business Online"],
    ["Business credit card FAQs", "Security and fraud"],
    ["Business credit card documents", "Explore business rewards"],
  ];

  const merchantServiceLinks = [["Managing your account", "Product Selector"]];

  const merchantToolsLinks = [
    ["Wells Fargo Mobile app", "Business Resources"],
    ["Wells Fargo Business Online", ""],
  ];

  const loansServiceLinks = [["PPP loan forgiveness", "How to apply for a line of credit"]];

  const loansToolsLinks = [
    ["Credit and financing", "Wells Fargo Mobile app"],
    ["Business FAQs", "Wells Fargo Business Online"],
    ["Security and fraud", ""],
  ];

  const payrollToolsLinks = [
    ["Wells Fargo Mobile app", "Wells Fargo Business Online"],
    ["Security and fraud", "Product Selector"],
  ];

  const personalBankingLinks = [
    ["Routing and account numbers", "Overdraft services"],
    ["Security and fraud", "Checking FAQs"],
    ["Global remittance", "Make an appointment"],
    ["Foreign exchange", "Activate debit card"],
  ];

  const homeLoansServiceLinks = [
    ["See what you can afford", "Shop for homes"],
    ["Start your application", "Manage your account"],
  ];

  const homeLoansEducationLinks = [
    ["Mortgage calculators", "Explore the learning center"],
    ["Renting versus buying", "Down payment options"],
    ["Homeownership and taxes", "Guide to escrow accounts"],
  ];

  const personalLoansServiceLinks = [["How to apply for a loan", "How to make a payment"]];

  const personalLoansEducationLinks = [
    ["Check your rate and loan options", "Debt consolidation calculator"],
    ["Understanding credit and debt", ""],
  ];

  const autoLoansServiceLinks = [["Other ways to make a payment", "Wells Fargo Mobile"]];

  const autoLoansEducationLinks = [["Auto loan FAQs", ""]];

  const businessResourcesToolsLinks = [
    ["Product Selector", "Supplier Diversity"],
    ["Impact of Women-Owned Business Report", ""],
  ];

  const advisorCards = [
    {
      icon: "handshake",
      title: "Dedicated financial advisor",
      body: "Personalized investment planning and advice",
      link: "Wells Fargo Advisors",
    },
    {
      icon: "phone",
      title: "Solutions Financial Advisor Team",
      body: "Investment guidance and goal-based planning",
      link: "Solutions Advisors",
      badge: "New",
    },
    {
      icon: "pie",
      title: "Automated investing",
      body: "Begin your investing journey with just $500",
      link: "Intuitive Investor",
    },
    {
      icon: "mobile",
      title: "Do-it-yourself investing",
      body: "Hands-on control with $0 online stock and ETF trades",
      link: "WellsTrade",
    },
  ];

  const insightsCards = [
    {
      imageUrl: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
      title: "Investment Strategy update",
      body: "Weekly market insights and possible impacts on investors from Wells Fargo Investment Institute.",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
      title: "Scams are on the rise. Protect yourself.",
      body: "Recognize the tell-tale signs of scams so you can safeguard your money.",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80",
      title: "Retirement strategies",
      body: "Whether you're close to retirement or years away, we can help you build a retirement plan to help meet your goals.",
    },
  ];

  const aboutCards = [
    {
      iconUrl: "/about1.png",
      title: "Investor relations",
      body: "Providing investors with information about our financial performance",
    },
    {
      iconUrl: "/about2.png",
      title: "Leadership and governance",
      body: "Earning trust by doing the right thing in the right way for customers, communities, and employees",
    },
    {
      iconUrl: "/about3.png",
      title: "Inclusion and accessibility",
      body: "Championing inclusion and accessibility in every aspect of our business",
    },
  ];

  const advisorIcons = {
    handshake: "https://placehold.co/120x120/FBC02D/9A733A.png?text=%F0%9F%A4%9D",
    phone: "https://placehold.co/120x120/FFCC80/9A733A.png?text=%E2%98%8E",
    pie: "https://placehold.co/120x120/FFF59D/9A733A.png?text=%25",
    mobile: "https://placehold.co/120x120/FFE082/9A733A.png?text=%F0%9F%93%B1",
  };

  const commercialInsightsCards = [
    {
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      title: "2025 Year-end Middle Market Indicator report:",
      linkText: "View report >",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
      title: "Special report",
      linkText: "Super Bowl 2026: Food Affordability for the Win",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=1200&q=80",
      title: "Beyond Cash Flow: Unlocking Capital with Asset-Based",
      linkText: "Read article >",
    },
  ];

  const corporateFeatureCards = [
    {
      imageUrl: "https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=1200&q=80",
      title: "Client Success",
      body: "Blackstone, Jon Gray, President & Chief Operating Officer",
      detail: "Window of opportunity",
      description:
        "As the world's largest alternative asset manager, Blackstone has the capabilities, scale and experience to bring individual investors opportunities in real estate, infrastructure, private credit and private equity.",
      linkText: "Read the story >",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=1200&q=80",
      title: "Deal Feature",
      body: "Shroders Sale to Nuveen",
      detail: "~£9.9 billion",
      description: "Wells Fargo to serve as the Lead Financial Advisor to Shroders\n\nFebruary 2026",
      linkText: "Read more >",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",
      title: "International Financing Review names Wells Fargo Corporate and Investment Banking the 2025 Bank of the Year",
      body: "",
      detail: "",
      description: "",
      linkText: "",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1607968565043-36af90dde238?auto=format&fit=crop&w=1200&q=80",
      title: "Deal Feature",
      body: "Mergers & Acquisitions",
      detail: "$82.7 billion",
      description: "Wells Fargo acted as Left Lead Arranger and Financial Advisor to Netflix\n\nDecember 2025",
      linkText: "Read press release >",
    },
  ];

  const corporateStoryCards = [
    {
      imageUrl: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
      title: "CIB's growth featured in The Wall Street Journal",
      body: "",
      linkText: "Read the story >",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
      title: "2025: A Banner Year of Dealmaking",
      body: "Our Mergers & Acquisitions leaders share data, analysis, and insights on the banner year for dealmaking in 2025 and the outlook for 2026.",
      linkText: "Read more (PDF) >",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=80",
      title: "Charlie Scharf featured in Fortune",
      body: "Our CEO talks about Wells Fargo's comeback. See how CIB is playing a critical role",
      linkText: "Read the story >",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
      title: "The Future of Financing AI",
      body: "The AI boom brings both opportunities and challenges across the ecosystem. What's the path ahead, and how can companies and investors meet the moment?",
      linkText: "Watch Video >",
    },
  ];

  const corporateSolutionsCards = [
    {
      imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
      title: "Corporate advisory",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
      title: "Investment banking",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
      title: "Capital markets",
    },
  ];

  const businessTopCards = [
    {
      icon: "check",
      title: "Banking services evolved",
      body: "Explore business checking accounts that work for you today and tomorrow",
      linkText: "Business checking",
    },
    {
      icon: "card",
      title: "Earn a $500 cash reward bonus",
      body: "Plus, earn unlimited 2% cash rewards on purchases. Terms apply.",
      linkText: "Learn more",
    },
    {
      icon: "pay",
      title: "Payments taken with ease",
      body: "Accept card payments on-site, online, or on the go",
      linkText: "Merchant Services",
    },
    {
      icon: "fund",
      title: "Funding for your business",
      body: "Access funds for growth and cash flow when you need them",
      linkText: "Business lines and loans",
    },
  ];

  const businessWhyCards = [
    {
      imageUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
      title: "Tailored",
      body: "We provide personalized options by working with you to develop a deep, long-term understanding of your business.",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1400&q=80",
      title: "Supportive",
      body: "Our bankers have the knowledge to help you move your business forward - now and in the future.",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=80",
      title: "Simple",
      body: "We provide easy-to-use products, tools, and resources for businesses to help simplify your financial life.",
    },
  ];

  const businessResourceCards = [
    {
      imageUrl: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=1400&q=80",
      title: "Get the right resources for right now",
      body: "We're here to support you with tips, tools, and guidance to help your business thrive.",
      buttonText: "Explore now",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
      title: "Prepare before you apply",
      body: "Gather the documents you'll need to open a business checking account.",
      buttonText: "Get started",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1529078155058-5d716f45d604?auto=format&fit=crop&w=1400&q=80",
      title: "Help protect your business",
      body: "Learn more about trademarks, copyrights, and patents.",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=80",
      title: "Payroll Services",
      body: "Helping you meet your payroll and HR needs.",
    },
  ];

  const personalTopCards = [
    {
      icon: "card",
      title: "Earn a $200 cash rewards bonus",
      body: "Plus, earn unlimited 2% cash rewards on purchases with $0 annual fee. Terms apply.",
      linkText: "Learn more",
    },
    {
      icon: "bonus",
      title: "New customer? Say hello to a $125 bonus",
      body: "Open a Clear Access Banking account, great for students & more, complete offer requirements",
      linkText: "See offer details",
    },
    {
      icon: "save",
      title: "Open a savings account",
      body: "Explore our savings accounts and find the right fit for you",
      linkText: "Get started",
    },
    {
      icon: "rates",
      title: "Interest rates today",
      body: "",
      linkText: "Check rates",
    },
  ];

  const personalGuidanceCards = [
    {
      imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1400&q=80",
      title: "Secure your next chapter",
      body: "Protect what you've built as you look ahead",
      buttonText: "Unlock your options",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1400&q=80",
      title: "Your shield against scams",
      body: "Spot the latest tactics scammers are using",
      buttonText: "Get the latest",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1400&q=80",
      title: "Paze offers added security",
      body: "When checking out online, your actual card number is not shared with merchants",
      buttonText: "Explore Paze",
    },
  ];

  useEffect(() => {
    setUsername(initialUsername);
  }, [initialUsername]);

  useEffect(() => {
    setPassword(initialPassword);
  }, [initialPassword]);

  useEffect(() => {
    function getGreetingForCurrentHour() {
      const hour = new Date().getHours();

      if (hour < 12) {
        return "Good morning";
      }

      if (hour < 17) {
        return "Good afternoon";
      }

      return "Good evening";
    }

    setTimeGreeting(getGreetingForCurrentHour());

    const timer = setInterval(() => {
      setTimeGreeting(getGreetingForCurrentHour());
    }, 60 * 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isBusiness && !isPersonal) {
      setActiveBusinessMega(null);
    }
  }, [isBusiness, isPersonal]);

  useEffect(() => {
    return () => {
      if (businessMegaTimerRef.current) {
        clearTimeout(businessMegaTimerRef.current);
      }
    };
  }, []);

  const openBusinessMega = (menuId) => {
    if (businessMegaTimerRef.current) {
      clearTimeout(businessMegaTimerRef.current);
      businessMegaTimerRef.current = null;
    }
    setActiveBusinessMega(menuId);
  };

  const closeBusinessMegaSoon = () => {
    if (businessMegaTimerRef.current) {
      clearTimeout(businessMegaTimerRef.current);
    }
    businessMegaTimerRef.current = setTimeout(() => {
      setActiveBusinessMega(null);
      businessMegaTimerRef.current = null;
    }, 120);
  };

  useEffect(() => {
    function handlePointerDown(event) {
      if (helpMenuRef.current && !helpMenuRef.current.contains(event.target)) {
        setIsHelpMenuOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsHelpMenuOpen(false);
        setIsSearchOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    setIsHelpMenuOpen(false);
    setIsFindLocationOpen(false);
    setIsQuickHelpOpen(false);
  }, [activePrimary]);

  useEffect(() => {
    if (!isHelpMenuOpen) {
      return undefined;
    }

    function updateOverlayTop() {
      const navBottom = secondaryNavRef.current?.getBoundingClientRect().bottom ?? 0;
      setHelpOverlayTop(Math.max(0, Math.round(navBottom)));
    }

    updateOverlayTop();
    window.addEventListener("resize", updateOverlayTop);
    window.addEventListener("scroll", updateOverlayTop, { passive: true });

    return () => {
      window.removeEventListener("resize", updateOverlayTop);
      window.removeEventListener("scroll", updateOverlayTop);
    };
  }, [isHelpMenuOpen, activePrimary]);

  async function handleSignIn() {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.expired) {
          setModalMessage("Your access link has expired.");
        } else {
          setModalMessage(data.message ?? "Invalid username or password.");
        }
        return;
      }

      if (data.guestUserId) {
        sessionStorage.setItem("guestUserId", data.guestUserId);
      }

      router.push("/pin-verification");
    } catch {
      setModalMessage("Unable to sign in right now.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleCloseModal() {
    const shouldRedirectHome = modalMessage === "Your access link has expired.";

    setModalMessage("");

    if (shouldRedirectHome) {
      router.replace("/");
    }
  }

  return (
    <>
      <div
        className={`${styles.root} ${isInvesting ? styles.modeInvesting : ""} ${isAbout ? styles.modeAbout : ""} ${isCommercial ? styles.modeCommercial : ""} ${isCorporate ? styles.modeCorporate : ""}`}
      >
        {isSearchOpen ? (
          <button
            type="button"
            className={styles.searchOverlayBackdrop}
            aria-label="Close search"
            onClick={() => setIsSearchOpen(false)}
          />
        ) : null}

        {isHelpMenuOpen ? (
          <button
            type="button"
            className={styles.helpMenuBackdrop}
            aria-label="Close help menu"
            onClick={() => setIsHelpMenuOpen(false)}
            style={{ top: `${helpOverlayTop}px` }}
          />
        ) : null}

        {isSearchOpen ? (
          <section className={styles.searchOverlayPanel} role="dialog" aria-modal="true" aria-label="Search">
            <form className={styles.searchOverlayTopBar} onSubmit={(event) => event.preventDefault()}>
              <span className={styles.searchOverlayIcon} aria-hidden="true" />
              <input
                type="text"
                className={styles.searchOverlayInput}
                defaultValue="Search"
                aria-label="Search input"
                autoFocus
              />
              <button
                type="button"
                className={styles.searchOverlayClose}
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
              >
                ×
              </button>
            </form>

            <div className={styles.searchOverlayBody}>
              <h3>
                Popular searches
              </h3>
              <ul>
                {popularSearches.map((item) => (
                  <li key={item}>
                    <a href="#">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <header className={`${styles.topHeader} ${isInvesting ? styles.topHeaderInvesting : ""} ${isHelpMenuOpen ? styles.topHeaderHelpOpen : ""}`}>
          <div className={`${styles.shell} ${styles.brandRow}`}>
            <h1 className={styles.wordmark}>
              <img className={styles.wordmarkLogo} src={isInvesting ? "/logo2.png" : "/logo.png"} alt="Wells Fargo" />
            </h1>
            <div className={styles.utilityLinks} aria-label="Utility navigation">
              {isEnterprise ? (
                <a href="#" className={styles.utilityLink}>Customer Service</a>
              ) : (
                <>
                  <a href="#" className={styles.utilityLink}>ATMs/Locations</a>
                  <div className={styles.utilityHelpWrap} ref={helpMenuRef}>
                    <button
                      type="button"
                      className={`${styles.utilityLinkButton} ${isHelpMenuOpen ? styles.utilityLinkButtonActive : ""}`}
                      onClick={() => setIsHelpMenuOpen((open) => !open)}
                      aria-haspopup="menu"
                      aria-expanded={isHelpMenuOpen}
                    >
                      Help
                    </button>

                    {isHelpMenuOpen ? (
                      <div className={styles.utilityHelpPanel} role="menu" aria-label="Help options">
                        <span className={styles.utilityHelpArrow} aria-hidden="true" />
                        <h4>How can we help?</h4>

                        <div className={styles.utilityHelpActions}>
                          <a
                            href="#"
                            className={`${styles.utilityHelpAction} ${styles.utilityHelpActionPrimary}`}
                            role="menuitem"
                            aria-controls="find_location_block"
                            aria-expanded={isFindLocationOpen}
                            onClick={(event) => {
                              event.preventDefault();
                              setIsFindLocationOpen((open) => !open);
                            }}
                          >
                            <span className={`${styles.utilityHelpActionIcon} ${styles.utilityHelpActionIconLocation}`} aria-hidden="true">&zwj;</span>
                            <span>Find a location</span>
                            <span
                              className={`${styles.utilityHelpActionCaret} ${isFindLocationOpen ? styles.utilityHelpActionCaretOpen : ""}`}
                              aria-hidden="true"
                            >
                              &zwj;
                            </span>
                          </a>
                          {isFindLocationOpen ? (
                            <div id="find_location_block" className={styles.utilityHelpContentBlock}>
                              <form action="/locator/search/" method="get" className={styles.utilityHelpLocationForm}>
                                <div className={styles.utilityHelpInputWrap}>
                                  <input
                                    id="supportDropDownLocator"
                                    name="searchTxt"
                                    type="text"
                                    aria-label="City, State or ZIP"
                                    className={styles.utilityHelpInput}
                                  />
                                  <label htmlFor="supportDropDownLocator">City, State or ZIP</label>
                                </div>
                                <button type="submit" className={styles.utilityHelpGoBtn}>Go</button>
                              </form>
                            </div>
                          ) : null}
                          <a href="#" className={`${styles.utilityHelpAction} ${styles.utilityHelpActionSecondary}`} role="menuitem">
                            <span className={`${styles.utilityHelpActionIcon} ${styles.utilityHelpActionIconCalendar}`} aria-hidden="true">&zwj;</span>
                            <span>Make an appointment</span>
                          </a>
                          <a
                            href="#"
                            className={`${styles.utilityHelpAction} ${styles.utilityHelpActionQuick}`}
                            role="menuitem"
                            aria-controls="quick_help_block"
                            aria-expanded={isQuickHelpOpen}
                            onClick={(event) => {
                              event.preventDefault();
                              setIsQuickHelpOpen((open) => !open);
                            }}
                          >
                            <span className={`${styles.utilityHelpActionIcon} ${styles.utilityHelpActionIconQuestion}`} aria-hidden="true">&zwj;</span>
                            <span>Quick help</span>
                            <span
                              className={`${styles.utilityHelpActionCaret} ${isQuickHelpOpen ? styles.utilityHelpActionCaretOpen : ""}`}
                              aria-hidden="true"
                            >
                              &zwj;
                            </span>
                          </a>
                          {isQuickHelpOpen ? (
                            <div id="quick_help_block" className={styles.utilityHelpContentBlock}>
                              <ul className={styles.utilityHelpQuickList}>
                                <li><a href="#">Customer service and FAQs</a></li>
                                <li><a href="#">Find routing and account numbers</a></li>
                              </ul>
                            </div>
                          ) : null}
                        </div>

                        <div className={styles.utilityHelpFaqSection}>
                          <h5>Popular FAQs</h5>
                          <a href="#" className={styles.utilityHelpFaqItem} role="menuitem">
                            <span>How do I find my routing and account numbers?</span>
                            <span className={styles.utilityHelpFaqChevron} aria-hidden="true">&zwj;</span>
                          </a>
                          <a href="#" className={styles.utilityHelpFaqItem} role="menuitem">
                            <span>Is there a fee for Zelle<sup>&reg;</sup>?</span>
                            <span className={styles.utilityHelpFaqChevron} aria-hidden="true">&zwj;</span>
                          </a>
                          <a href="#" className={styles.utilityHelpFaqItem} role="menuitem">
                            <span>How do I report suspected fraud?</span>
                            <span className={styles.utilityHelpFaqChevron} aria-hidden="true">&zwj;</span>
                          </a>
                          <a href="#" className={styles.utilityHelpFaqItem} role="menuitem">
                            <span>See more FAQs</span>
                            <span className={styles.utilityHelpFaqChevron} aria-hidden="true">&zwj;</span>
                          </a>
                        </div>
                      </div>
                    ) : null}
                  </div>
                  <a href="#" className={styles.utilityLink}>Espanol</a>
                </>
              )}
              <button
                className={styles.searchBtn}
                aria-label="Search"
                type="button"
                onClick={() => {
                  setIsHelpMenuOpen(false);
                  setIsSearchOpen(true);
                }}
              >
                <span className={styles.searchIcon} />
              </button>
              <button
                className={styles.signOnPill}
                type="button"
                onClick={() => router.push("/auth/login")}
              >
                Sign On
              </button>
            </div>
          </div>
          <div className={styles.goldLine} />
        </header>

        <nav className={styles.primaryNav} aria-label="Primary navigation">
          <div className={`${styles.shell} ${styles.navScroll}`}>
            <a
              href="#"
              className={activePrimary === "personal" ? styles.navActive : ""}
              onClick={(event) => {
                event.preventDefault();
                setActivePrimary("personal");
              }}
            >
              Personal
            </a>
            <a
              href="#"
              className={isInvesting ? styles.navActive : ""}
              onClick={(event) => {
                event.preventDefault();
                setActivePrimary("investing");
              }}
            >
              Investing & Wealth Management
            </a>
            <a
              href="#"
              className={isBusiness ? styles.navActive : ""}
              onClick={(event) => {
                event.preventDefault();
                setActivePrimary("business");
              }}
            >
              Business
            </a>
            <a
              href="#"
              className={isCommercial ? styles.navActive : ""}
              onClick={(event) => {
                event.preventDefault();
                setActivePrimary("commercial");
              }}
            >
              Commercial Banking
            </a>
            <a
              href="#"
              className={isCorporate ? styles.navActive : ""}
              onClick={(event) => {
                event.preventDefault();
                setActivePrimary("corporate");
              }}
            >
              Corporate & Investment Banking
            </a>
            <a
              href="#"
              className={isAbout ? styles.navActive : ""}
              onClick={(event) => {
                event.preventDefault();
                setActivePrimary("about");
              }}
            >
              About Wells Fargo
            </a>
          </div>
        </nav>

        <nav
          className={styles.secondaryNav}
          aria-label="Banking categories"
          ref={secondaryNavRef}
          onMouseLeave={closeBusinessMegaSoon}
        >
          <div className={`${styles.shell} ${styles.navScroll} ${styles.navSecondary}`}>
            {isAbout ? (
              <>
                <a href="#">Investor Relations</a>
                <a href="#">Leadership & Governance</a>
                <a href="#">Inclusion & Accessibility</a>
                <a href="#">Careers</a>
                <a href="#">Responsibility & Impact</a>
                <a href="#">Newsroom</a>
                <a href="#">Our Stories</a>
              </>
            ) : isCorporate ? (
              <>
                <a href="#">Investment Banking</a>
                <a href="#">Global Markets</a>
                <a href="#">Commercial Real Estate</a>
                <a href="#">Lending</a>
                <a href="#">Global Payments & Liquidity</a>
                <a href="#">Our Approach</a>
                <a href="#">Economics & Insights</a>
              </>
            ) : isCommercial ? (
              <>
                <a href="#">Customers and Industries</a>
                <a href="#">Solutions</a>
                <a href="#">Commercial Banking Leadership</a>
                <a href="#">Insights & Reports</a>
              </>
            ) : isInvesting ? (
              <>
                <a href="#" className={styles.secondaryActive}>Investing</a>
                <a href="#">Private Wealth</a>
              </>
            ) : (
              <>
                <a
                  href="#"
                  onMouseEnter={() => openBusinessMega("checking")}
                  className={`${styles.secondaryMegaTrigger} ${activeBusinessMega === "checking" ? styles.secondaryMegaTriggerActive : ""}`}
                >
                  Checking
                </a>
                <a
                  href="#"
                  onMouseEnter={() => openBusinessMega("savings")}
                  className={`${styles.secondaryMegaTrigger} ${activeBusinessMega === "savings" ? styles.secondaryMegaTriggerActive : ""}`}
                >
                  Savings & CDs
                </a>
                <a
                  href="#"
                  onMouseEnter={() => openBusinessMega("credit")}
                  className={`${styles.secondaryMegaTrigger} ${activeBusinessMega === "credit" ? styles.secondaryMegaTriggerActive : ""}`}
                >
                  Credit Cards
                </a>
              </>
            )}
            {!isInvesting && !isAbout && !isCommercial && !isCorporate && isBusiness ? (
              <>
                <a
                  href="#"
                  onMouseEnter={() => openBusinessMega("merchant")}
                  className={`${styles.secondaryMegaTrigger} ${activeBusinessMega === "merchant" ? styles.secondaryMegaTriggerActive : ""}`}
                >
                  Merchant Services
                </a>
                <a
                  href="#"
                  onMouseEnter={() => openBusinessMega("loans")}
                  className={`${styles.secondaryMegaTrigger} ${activeBusinessMega === "loans" ? styles.secondaryMegaTriggerActive : ""}`}
                >
                  Lines & Loans
                </a>
                <a
                  href="#"
                  onMouseEnter={() => openBusinessMega("payroll")}
                  className={`${styles.secondaryMegaTrigger} ${activeBusinessMega === "payroll" ? styles.secondaryMegaTriggerActive : ""}`}
                >
                  Payroll Services
                </a>
                <a
                  href="#"
                  onMouseEnter={() => openBusinessMega("business-resources")}
                  className={`${styles.secondaryMegaTrigger} ${activeBusinessMega === "business-resources" ? styles.secondaryMegaTriggerActive : ""}`}
                >
                  Business Resources
                </a>
              </>
            ) : null}
            {!isInvesting && !isAbout && !isCommercial && !isCorporate && !isBusiness ? (
              <>
                <a
                  href="#"
                  onMouseEnter={() => openBusinessMega("home-loans")}
                  className={`${styles.secondaryMegaTrigger} ${activeBusinessMega === "home-loans" ? styles.secondaryMegaTriggerActive : ""}`}
                >
                  Home Loans
                </a>
                <a
                  href="#"
                  onMouseEnter={() => openBusinessMega("personal-loans")}
                  className={`${styles.secondaryMegaTrigger} ${activeBusinessMega === "personal-loans" ? styles.secondaryMegaTriggerActive : ""}`}
                >
                  Personal Loans
                </a>
                <a
                  href="#"
                  onMouseEnter={() => openBusinessMega("auto-loans")}
                  className={`${styles.secondaryMegaTrigger} ${activeBusinessMega === "auto-loans" ? styles.secondaryMegaTriggerActive : ""}`}
                >
                  Auto Loans
                </a>
                <a
                  href="#"
                  onMouseEnter={() => openBusinessMega("premier")}
                  className={`${styles.secondaryMegaTrigger} ${activeBusinessMega === "premier" ? styles.secondaryMegaTriggerActive : ""}`}
                >
                  Premier
                </a>
                <a
                  href="#"
                  onMouseEnter={() => openBusinessMega("education-tools")}
                  className={`${styles.secondaryMegaTrigger} ${activeBusinessMega === "education-tools" ? styles.secondaryMegaTriggerActive : ""}`}
                >
                  Education & Tools
                </a>
              </>
            ) : null}
          </div>

          {(isBusiness || isPersonal) && activeBusinessMega ? (
            <section
              className={`${styles.checkingMegaMenu} ${activeBusinessMega === "credit" ? styles.creditMegaMenu : ""} ${activeBusinessMega === "merchant" ? styles.merchantMegaMenu : ""} ${activeBusinessMega === "loans" ? styles.loansMegaMenu : ""} ${activeBusinessMega === "payroll" ? styles.payrollMegaMenu : ""} ${activeBusinessMega === "business-resources" ? styles.businessResourcesMegaMenu : ""} ${activeBusinessMega === "home-loans" ? styles.homeLoansMegaMenu : ""} ${activeBusinessMega === "personal-loans" ? styles.personalLoansMegaMenu : ""} ${activeBusinessMega === "auto-loans" ? styles.autoLoansMegaMenu : ""} ${activeBusinessMega === "premier" ? styles.premierMegaMenu : ""} ${activeBusinessMega === "education-tools" ? styles.educationToolsMegaMenu : ""}`}
              onMouseEnter={() => openBusinessMega(activeBusinessMega)}
              onMouseLeave={closeBusinessMegaSoon}
              aria-label={
                activeBusinessMega === "checking" && isPersonal
                  ? "Personal checking services"
                  : activeBusinessMega === "home-loans"
                    ? "Home loans services"
                    : activeBusinessMega === "personal-loans"
                      ? "Personal loans services"
                      : activeBusinessMega === "auto-loans"
                        ? "Auto loans services"
                        : activeBusinessMega === "premier"
                          ? "Premier services"
                          : activeBusinessMega === "education-tools"
                            ? "Education and tools"
                  : activeBusinessMega === "savings"
                  ? "Savings services"
                  : activeBusinessMega === "credit"
                    ? "Credit cards services"
                    : activeBusinessMega === "merchant"
                      ? "Merchant services"
                      : activeBusinessMega === "loans"
                        ? "Lines and loans services"
                        : activeBusinessMega === "payroll"
                          ? "Payroll services"
                          : activeBusinessMega === "business-resources"
                            ? "Business resources"
                    : "Checking services"
              }
            >
              <div className={styles.checkingMegaLeft}>
                {activeBusinessMega === "education-tools" ? (
                  <>
                    <div className={styles.checkingMegaActions}>
                      <button type="button" className={styles.checkingCtaButton}>Financial Goals</button>
                      <button type="button" className={styles.checkingRatesButton}>LifeSync</button>
                    </div>

                    <div className={styles.personalCheckingCardsGrid}>
                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconPig}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Save</a>
                          <p>Kick off your savings journey with the right tips and tools</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconMoneyHand}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Borrow</a>
                          <p>Learn how your borrowing power goes beyond lending</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconShield}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Protect</a>
                          <p>Start securing your financial future with the help of our advice</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconChart}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Invest</a>
                          <p>Take the first steps towards investing towards your future</p>
                        </div>
                      </article>
                    </div>
                  </>
                ) : activeBusinessMega === "premier" ? (
                  <>
                    <div className={styles.checkingMegaActions}>
                      <button type="button" className={styles.checkingCtaButton}>Premier services overview</button>
                    </div>

                    <div className={styles.premierSingleWrap}>
                      <div className={styles.resourceCardsGrid}>
                        <article className={styles.checkingCardItem}>
                          <span className={`${styles.checkingIcon} ${styles.checkingIconSparkleHand}`} aria-hidden="true" />
                          <div>
                            <a href="#" className={styles.checkingCardTitle}>Introducing Wells Fargo Premier</a>
                            <p>Elevate your financial expectations</p>
                          </div>
                        </article>

                        <article className={styles.checkingCardItem}>
                          <span className={`${styles.checkingIcon} ${styles.checkingIconCard}`} aria-hidden="true" />
                          <div>
                            <a href="#" className={styles.checkingCardTitle}>Premier Checking</a>
                            <p>An interest-bearing account with our premier level of relationship banking benefits</p>
                          </div>
                        </article>
                      </div>
                    </div>
                  </>
                ) : activeBusinessMega === "auto-loans" ? (
                  <>
                    <div className={styles.checkingMegaActions}>
                      <button type="button" className={styles.checkingCtaButton}>Explore auto loans</button>
                    </div>

                    <div className={styles.personalCheckingCardsGrid}>
                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconCar}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Current auto loan customers</a>
                          <p>Sign in to make payments, view statements, set up alerts, and more</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconPercent}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Vehicle financing</a>
                          <p>New and used vehicle financing through your dealer</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconPhone}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Enroll in Wells Fargo Online<sup>®</sup></a>
                          <p>Use online banking to manage your auto loan</p>
                        </div>
                      </article>
                    </div>
                  </>
                ) : activeBusinessMega === "personal-loans" ? (
                  <>
                    <div className={styles.checkingMegaActions}>
                      <button type="button" className={styles.checkingCtaButton}>See my loan options</button>
                    </div>

                    <div className={styles.personalCheckingCardsGrid}>
                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconPercent}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Personal loans</a>
                          <p>Learn how a personal loan can help you with funds for life events like graduations and weddings, adoption and fertility, or other needs</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconHouse}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Loans for home improvement</a>
                          <p>Use a personal loan to pay for home renovations and repairs</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconCardArrows}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Finance a large expense</a>
                          <p>Pay for new appliances, car repairs, medical expenses, and more</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconTarget}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Consolidate debt</a>
                          <p>Combine your higher-interest debt into one manageable payment</p>
                        </div>
                      </article>
                    </div>
                  </>
                ) : activeBusinessMega === "home-loans" ? (
                  <>
                    <div className={styles.checkingMegaActions}>
                      <button type="button" className={styles.checkingCtaButton}>View home loans</button>
                      <button type="button" className={styles.checkingRatesButton}>Get a personalized rate quote</button>
                    </div>

                    <div className={styles.personalCheckingCardsGrid}>
                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconHouse}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Buy a home</a>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconRefinance}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Refinance your mortgage</a>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconPercent}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Check mortgage rates</a>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconPig}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>First-time homebuyer programs</a>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconHousePercent}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Compare loan types</a>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconHandshake}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Offers for existing customers</a>
                        </div>
                      </article>
                    </div>
                  </>
                ) : activeBusinessMega === "checking" && isPersonal ? (
                  <>
                    <div className={styles.checkingMegaActions}>
                      <button type="button" className={styles.checkingCtaButton}>View all checking accounts</button>
                      <button type="button" className={styles.checkingRatesButton}>Compare checking accounts</button>
                    </div>

                    <div className={styles.personalCheckingCardsGrid}>
                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconPig}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Clear Access Banking</a>
                          <p>An account that helps you spend only what you have in it</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconPercent}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Prime Checking</a>
                          <p>Many discounts and benefits are included with this interest-bearing account</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconStar}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Everyday Checking</a>
                          <p>Our most popular account for managing day-to-day financial needs</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconSparkleHand}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Premier Checking</a>
                          <p>An interest-bearing account with our premier level of relationship banking benefits</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconApple}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Student/teen banking</a>
                          <p>Account options ideal for teens and students</p>
                        </div>
                      </article>
                    </div>
                  </>
                ) : activeBusinessMega === "credit" ? (
                  <div className={styles.creditHeroWrap}>
                    <span className={styles.creditHeroCard} aria-hidden="true" />
                    <div>
                      <a href="#" className={styles.checkingCardTitle}>Signify Business Cash<sup>®</sup> Card</a>
                      <p className={styles.creditHeroText}>Earn unlimited 2% cash rewards on purchases for your business</p>
                    </div>
                  </div>
                ) : activeBusinessMega === "merchant" ? (
                  <>
                    <div className={styles.checkingMegaActions}>
                      <button type="button" className={styles.checkingCtaButton}>Talk to a consultant</button>
                    </div>

                    <div className={styles.checkingCardsGrid}>
                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconSearch}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Payment processing options</a>
                          <p>Explore point-of-sale (POS) and online card payment solutions</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconCardArrows}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Merchant services overview</a>
                          <p>Accept card payments from customers however they choose to pay</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconHandshake}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Mid-market and enterprise solutions</a>
                          <p>Automate and integrate payment acceptance solutions that scale</p>
                        </div>
                      </article>
                    </div>
                  </>
                ) : activeBusinessMega === "loans" ? (
                  <>
                    <div className={styles.checkingMegaActions}>
                      <button type="button" className={styles.checkingCtaButton}>View products</button>
                    </div>

                    <div className={styles.checkingCardsGrid}>
                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconPercent}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Business lines of credit</a>
                          <p>For businesses that need to supplement their cash flow</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconTarget}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Product Selector</a>
                          <p>Tell us about your business and we&apos;ll suggest options for you</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconCardArrows}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>SBA loans</a>
                          <p>For businesses interested in longer repayment terms and lower down payments</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconMedical}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Healthcare practice financing</a>
                          <p>For practice owners looking for financing options</p>
                        </div>
                      </article>
                    </div>
                  </>
                ) : activeBusinessMega === "payroll" ? (
                  <>
                    <div className={styles.checkingMegaActions}>
                      <button type="button" className={styles.checkingCtaButton}>View payroll services</button>
                    </div>

                    <div className={styles.payrollSingleWrap}>
                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconCardArrows}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Payroll Services</a>
                          <p>Helping you meet your payroll and HR needs</p>
                        </div>
                      </article>
                    </div>
                  </>
                ) : activeBusinessMega === "business-resources" ? (
                  <>
                    <div className={styles.checkingMegaActions}>
                      <button type="button" className={styles.checkingCtaButton}>View the resource center</button>
                    </div>

                    <div className={styles.resourceSingleWrap}>
                      <div className={styles.resourceCardsGrid}>
                        <article className={styles.resourceCardItem}>
                          <a href="#" className={styles.checkingCardTitle}>Business Articles and Insights</a>
                          <p>Discover resources to help you achieve your goals</p>
                        </article>

                        <article className={styles.resourceCardItem}>
                          <a href="#" className={styles.checkingCardTitle}>Women-owned business resources</a>
                          <p>Learn about unique solutions designed for women entrepreneurs</p>
                        </article>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className={styles.checkingMegaActions}>
                      <button type="button" className={styles.checkingCtaButton}>
                        {activeBusinessMega === "savings" ? "View business savings accounts" : "View business checking accounts"}
                      </button>
                      {activeBusinessMega === "savings" ? (
                        <button type="button" className={styles.checkingRatesButton}>Check all rates</button>
                      ) : null}
                    </div>

                    <div className={styles.checkingCardsGrid}>
                      {activeBusinessMega === "savings" ? (
                    <>
                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconMoney}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Business Market Rate Savings</a>
                          <p>For businesses with lower balances just starting to save</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconRefreshMoney}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Business Platinum Savings</a>
                          <p>For businesses with higher balances</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconLeaf}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Business Time Accounts (CDs)</a>
                          <p>For businesses seeking to earn a fixed interest rate over a fixed length of time</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconTarget}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Product Selector</a>
                          <p>Tell us about your business and we&apos;ll suggest options for you</p>
                        </div>
                      </article>
                    </>
                  ) : (
                    <>
                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconCard}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Initiate Business Checking<sup>®</sup></a>
                          <p>For businesses with lower balances and fewer financial transactions</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconStar}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Navigate Business Checking<sup>®</sup></a>
                          <p>For established businesses with higher balances and more financial activity</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconBriefcase}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Optimize Business Checking<sup>®</sup></a>
                          <p>For businesses with sophisticated banking needs including treasury management services</p>
                        </div>
                      </article>

                      <article className={styles.checkingCardItem}>
                        <span className={`${styles.checkingIcon} ${styles.checkingIconTarget}`} aria-hidden="true" />
                        <div>
                          <a href="#" className={styles.checkingCardTitle}>Product Selector</a>
                          <p>Tell us about your business and we&apos;ll suggest options for you</p>
                        </div>
                      </article>
                    </>
                  )}
                    </div>
                  </>
                )}
              </div>

              {activeBusinessMega === "education-tools" ? null : (
              <aside className={styles.checkingMegaRight}>
                {activeBusinessMega === "premier" ? (
                  <>
                    <h4>BANKING SERVICES</h4>
                    <div className={styles.checkingLinkColumns}>
                      {personalBankingLinks.map((row) => (
                        <Fragment key={`premier-banking-${row[0]}`}>
                          <a href="#">{row[0]}</a>
                          <a href="#">{row[1]}</a>
                        </Fragment>
                      ))}
                    </div>

                    <h4>DIGITAL BANKING</h4>
                    <div className={styles.checkingLinkColumns}>
                      <a href="#">Wells Fargo Online<sup>®</sup></a>
                      <a href="#">Wells Fargo Mobile<sup>®</sup> app</a>
                      <a href="#">Transfer and pay</a>
                      <a href="#">Report fraud</a>
                    </div>
                  </>
                ) : activeBusinessMega === "auto-loans" ? (
                  <>
                    <h4>AUTO LOAN SERVICES</h4>
                    <div className={styles.checkingLinkColumns}>
                      {autoLoansServiceLinks.map((row) => (
                        <Fragment key={`auto-loans-services-${row[0]}`}>
                          <a href="#">{row[0]}</a>
                          {row[1] ? <a href="#">{row[1]}<sup>®</sup> app</a> : <span />}
                        </Fragment>
                      ))}
                    </div>

                    <h4>EDUCATION & TOOLS</h4>
                    <div className={styles.checkingLinkColumns}>
                      {autoLoansEducationLinks.map((row) => (
                        <Fragment key={`auto-loans-education-${row[0]}`}>
                          <a href="#">{row[0]}</a>
                          {row[1] ? <a href="#">{row[1]}</a> : <span />}
                        </Fragment>
                      ))}
                    </div>
                  </>
                ) : activeBusinessMega === "personal-loans" ? (
                  <>
                    <h4>PERSONAL LOAN SERVICES</h4>
                    <div className={styles.checkingLinkColumns}>
                      {personalLoansServiceLinks.map((row) => (
                        <Fragment key={`personal-loans-services-${row[0]}`}>
                          <a href="#">{row[0]}</a>
                          <a href="#">{row[1]}</a>
                        </Fragment>
                      ))}
                    </div>

                    <h4>EDUCATION & TOOLS</h4>
                    <div className={styles.checkingLinkColumns}>
                      {personalLoansEducationLinks.map((row) => (
                        <Fragment key={`personal-loans-education-${row[0]}`}>
                          <a href="#">{row[0]}</a>
                          {row[1] ? <a href="#">{row[1]}</a> : <span />}
                        </Fragment>
                      ))}
                    </div>
                  </>
                ) : activeBusinessMega === "home-loans" ? (
                  <>
                    <h4>MORTGAGE SERVICES</h4>
                    <div className={styles.checkingLinkColumns}>
                      {homeLoansServiceLinks.map((row) => (
                        <Fragment key={`home-loans-services-${row[0]}`}>
                          <a href="#">{row[0]}</a>
                          <a href="#">{row[1]}</a>
                        </Fragment>
                      ))}
                    </div>

                    <h4>EDUCATION & TOOLS</h4>
                    <div className={styles.checkingLinkColumns}>
                      {homeLoansEducationLinks.map((row) => (
                        <Fragment key={`home-loans-education-${row[0]}`}>
                          <a href="#">{row[0]}</a>
                          <a href="#">{row[1]}</a>
                        </Fragment>
                      ))}
                    </div>
                  </>
                ) : activeBusinessMega === "checking" && isPersonal ? (
                  <>
                    <h4>BANKING SERVICES</h4>
                    <div className={styles.checkingLinkColumns}>
                      {personalBankingLinks.map((row) => (
                        <Fragment key={`personal-banking-${row[0]}`}>
                          <a href="#">{row[0]}</a>
                          <a href="#">{row[1]}</a>
                        </Fragment>
                      ))}
                    </div>

                    <h4>DIGITAL BANKING</h4>
                    <div className={styles.checkingLinkColumns}>
                      <a href="#">Wells Fargo Online<sup>®</sup></a>
                      <a href="#">Wells Fargo Mobile<sup>®</sup> app</a>
                      <a href="#">Transfer and pay</a>
                      <a href="#">Report fraud</a>
                    </div>
                  </>
                ) : activeBusinessMega === "credit" || activeBusinessMega === "payroll" || activeBusinessMega === "business-resources" ? null : (
                  <>
                    <h4>
                      {activeBusinessMega === "savings"
                        ? "SAVINGS SERVICES"
                        : activeBusinessMega === "merchant"
                          ? "MERCHANT SERVICES RESOURCES"
                          : activeBusinessMega === "loans"
                            ? "LINES & LOANS SERVICES"
                          : "CHECKING SERVICES"}
                    </h4>
                    <div className={styles.checkingLinkColumns}>
                      {(activeBusinessMega === "savings"
                        ? savingsServiceLinks
                        : activeBusinessMega === "merchant"
                          ? merchantServiceLinks
                          : activeBusinessMega === "loans"
                            ? loansServiceLinks
                          : checkingServiceLinks).map((row) => (
                        <Fragment key={`services-${row[0]}`}>
                          <a href="#">{row[0]}</a>
                          {row[1] ? <a href="#">{row[1]}</a> : <span />}
                        </Fragment>
                      ))}
                    </div>
                  </>
                )}

                {activeBusinessMega === "checking" && isPersonal ? null : activeBusinessMega === "home-loans" ? null : activeBusinessMega === "personal-loans" ? null : activeBusinessMega === "auto-loans" ? null : activeBusinessMega === "premier" ? null : (
                  <>
                    <h4>TOOLS & RESOURCES</h4>
                    <div className={styles.checkingLinkColumns}>
                      {(activeBusinessMega === "savings"
                        ? savingsToolsLinks
                        : activeBusinessMega === "credit"
                          ? creditToolsLinks
                          : activeBusinessMega === "merchant"
                            ? merchantToolsLinks
                            : activeBusinessMega === "loans"
                              ? loansToolsLinks
                              : activeBusinessMega === "payroll"
                                ? payrollToolsLinks
                                : activeBusinessMega === "business-resources"
                                  ? businessResourcesToolsLinks
                            : checkingToolsLinks).map((row) => (
                        <Fragment key={`tools-${row[0]}`}>
                          <a href="#">{row[0]}</a>
                          {row[1] ? <a href="#">{row[1]}</a> : <span />}
                        </Fragment>
                      ))}
                    </div>
                  </>
                )}
              </aside>
              )}
            </section>
          ) : null}
        </nav>

        {isCorporate ? (
          <main className={styles.corporatePage}>
            <section
              className={styles.corporateHero}
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.12) 58%, rgba(255,255,255,0.03) 100%), url('https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=2200&q=80')",
              }}
            >
              <div className={`${styles.shell} ${styles.commercialHeroInner}`}>
                <aside className={styles.vantageCard}>
                  <div className={styles.vantageTop}>
                    <h2>Wells Fargo Vantage<sup>®</sup></h2>
                    <button type="button" className={styles.vantageSignOnBtn}>Sign On</button>
                  </div>
                  <div className={styles.vantageLinks}>
                    <a href="#">Forgot password?</a>
                    <a href="#">About Vantage</a>
                    <a href="#">Security Center</a>
                    <a href="#">Privacy, Cookies, and Legal</a>
                  </div>
                </aside>

                <div className={styles.commercialHeroCopy}>
                  <h2>
                    People you trust and
                    <br />
                    respect, with the
                    <br />
                    strategic solutions and
                    <br />
                    financial strength to
                    <br />
                    help power your
                    <br />
                    business
                  </h2>
                  <button type="button" className={styles.commercialPdfBtn}>Hear what our clients are saying</button>
                </div>
              </div>
            </section>

            <section className={styles.corporateIntroSection}>
              <div className={styles.shell}>
                <div className={styles.commercialMark} />
                <h3>Explore recent perspectives and insights</h3>
                <p>
                  Explore how our team elevates industry solutions and enhances client experiences to drive
                  <br />
                  growth and achievement across sectors.
                </p>

                <div className={styles.corporateGrid}>
                  {corporateFeatureCards.map((card) => (
                    <article key={card.title} className={styles.corporateCard}>
                      <div className={styles.corporateCardImage} style={{ backgroundImage: `url('${card.imageUrl}')` }} />
                      <div className={styles.corporateCardBody}>
                        <h4>{card.title}</h4>
                        {card.body ? <p className={styles.corporateSub}>{card.body}</p> : null}
                        {card.detail ? <p className={styles.corporateStrong}>{card.detail}</p> : null}
                        {card.description ? <p className={styles.corporateDesc}>{card.description}</p> : null}
                        {card.linkText ? <a href="#">{card.linkText}</a> : null}
                      </div>
                    </article>
                  ))}
                </div>

                <div className={styles.corporateGrid}>
                  {corporateStoryCards.map((card) => (
                    <article key={card.title} className={styles.corporateCard}>
                      <div className={styles.corporateCardImage} style={{ backgroundImage: `url('${card.imageUrl}')` }} />
                      <div className={styles.corporateCardBody}>
                        <h4>{card.title}</h4>
                        {card.body ? <p className={styles.corporateDesc}>{card.body}</p> : null}
                        <a href="#">{card.linkText}</a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className={styles.corporateSolutionsSection}>
              <div className={styles.shell}>
                <div className={styles.commercialMark} />
                <h3>Solutions customized for your business</h3>
                <p>
                  Leverage our deep industry expertise, powerful financial support, and comprehensive solutions
                  <br />
                  for corporate and investment banking
                </p>

                <div className={styles.corporateSolutionsGrid}>
                  {corporateSolutionsCards.map((card) => (
                    <article key={card.title} className={styles.corporateSolutionCard}>
                      <div className={styles.corporateSolutionImage} style={{ backgroundImage: `url('${card.imageUrl}')` }} />
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </main>
        ) : isCommercial ? (
          <main className={styles.commercialPage}>
            <section
              className={styles.commercialHero}
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.08) 55%, rgba(255,255,255,0.04) 100%), url('https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=2200&q=80')",
              }}
            >
              <div className={`${styles.shell} ${styles.commercialHeroInner}`}>
                <aside className={styles.vantageCard}>
                  <div className={styles.vantageTop}>
                    <h2>Wells Fargo Vantage<sup>®</sup></h2>
                    <button type="button" className={styles.vantageSignOnBtn}>Sign On</button>
                  </div>
                  <div className={styles.vantageLinks}>
                    <a href="#">Forgot password?</a>
                    <a href="#">About Vantage</a>
                    <a href="#">Security Center</a>
                    <a href="#">Privacy, Cookies, and Legal</a>
                  </div>
                </aside>

                <div className={styles.commercialHeroCopy}>
                  <h2>
                    Business can be
                    <br />
                    complicated-your
                    <br />
                    banking shouldn&apos;t be.
                  </h2>
                  <button type="button" className={styles.commercialPdfBtn}>View Infographic (PDF)</button>
                </div>
              </div>
            </section>

            <section className={styles.commercialSmartSection}>
              <div className={styles.shell}>
                <div className={styles.commercialMark} />
                <h3>Seamless, scalable, smart</h3>
                <p>
                  Turn to our team for market-leading financial solutions, trusted insights, and the strength of
                  <br />
                  our global footprint.
                </p>

                <div className={styles.commercialPillRow}>
                  <button type="button">Financing your business</button>
                  <button type="button">Payments and liquidity solutions</button>
                </div>
              </div>
            </section>

            <section
              className={styles.commercialIndustrySection}
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(243,243,243,0.9) 0%, rgba(243,243,243,0.45) 35%, rgba(243,243,243,0.08) 100%), url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2200&q=80')",
              }}
            >
              <div className={`${styles.shell} ${styles.commercialIndustryInner}`}>
                <div className={styles.commercialIndustryCopy}>
                  <h3>
                    Navigating the unique
                    <br />
                    challenges of your
                    <br />
                    industry
                  </h3>
                  <p>
                    From health care to technology, food to
                    <br />
                    manufacturing, we have broad and deep
                    <br />
                    experience across many industries and
                    <br />
                    sectors. We&apos;ll help you identify and take
                    <br />
                    advantage of key opportunities
                    <br />
                    throughout the cycles of your business
                    <br />
                    and the economy.
                  </p>
                </div>
              </div>
            </section>

            <section className={styles.commercialInsightsSection}>
              <div className={styles.shell}>
                <h3>Sharing insights on what matters to you</h3>
                <p>
                  Take a deep dive with our experts as they present valuable research, analysis, and perspectives
                  <br />
                  on current innovations and industry trends.
                </p>

                <div className={styles.commercialInsightsGrid}>
                  {commercialInsightsCards.map((card) => (
                    <article key={card.title} className={styles.commercialInsightCard}>
                      <div className={styles.commercialInsightImage} style={{ backgroundImage: `url('${card.imageUrl}')` }} />
                      <div className={styles.commercialInsightBody}>
                        <h4>{card.title}</h4>
                        <a href="#">{card.linkText}</a>
                      </div>
                    </article>
                  ))}

                  <article className={styles.commercialTextCard}>
                    <div className={styles.commercialTextBlock}>
                      <h4>Grow your business with an Asset-Based Loan</h4>
                      <a href="#">View video &gt;</a>
                    </div>
                    <div className={styles.commercialTextBlock}>
                      <h4>Despite short-term uncertainty, sustainable energy tech poised for growth</h4>
                      <a href="#">Read article &gt;</a>
                    </div>
                  </article>
                </div>
              </div>
            </section>
          </main>
        ) : isAbout ? (
          <main className={styles.aboutPage}>
            <section className={styles.aboutHeroTop}>
              <div className={styles.shell}>
                <h2 className={styles.aboutHeading}>About Wells Fargo</h2>
              </div>
              <div
                className={styles.aboutHeroImage}
                style={{
                  backgroundImage: "url('/about.jpg')",
                }}
              />
              <div className={styles.shell}>
                <div className={styles.aboutStatementCard}>
                  <span className={styles.aboutStatementMark} aria-hidden="true" />
                  <h3>Putting people and communities first</h3>
                </div>
              </div>
            </section>

            <section className={styles.aboutCardSection}>
              <div className={`${styles.shell} ${styles.aboutCardGrid}`}>
                {aboutCards.map((card) => (
                  <article key={card.title} className={styles.aboutInfoCard}>
                    <div className={styles.aboutIconWrap}>
                      <img src={card.iconUrl} alt="" />
                    </div>
                    <div className={styles.aboutInfoBody}>
                      <h4>{card.title}</h4>
                      <p>{card.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className={styles.aboutCareerSection}>
              <div className={`${styles.shell} ${styles.aboutCareerGrid}`}>
                <div className={styles.aboutCareerCopy}>
                  <h3>
                    Imagine a rewarding
                    <br />
                    career with great work-
                    <br />
                    life balance
                  </h3>
                  <p>
                    Wherever you may be on your journey,
                    <br />
                    discover your sweet spot at Wells Fargo.
                  </p>
                  <button type="button" className={styles.aboutJoinBtn}>Join us</button>
                </div>
                <div
                  className={styles.aboutCareerArt}
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1300&q=80')",
                  }}
                />
              </div>
            </section>
          </main>
        ) : isInvesting ? (
          <main className={styles.investingPage}>
            <section className={styles.investingHero}>
              <div className={`${styles.shell} ${styles.investingHeroInner}`}>
                <div className={styles.investingOverlay}>
                  <h2>Your Investments.</h2>
                  <h3>Your way.</h3>
                  <p>
                    It's your future so you choose how
                    <br />
                    to invest for it.
                  </p>
                  <button type="button" className={styles.learnMoreBtn}>Learn more</button>
                </div>
              </div>
            </section>

            <section className={styles.advisorSection}>
              <div className={`${styles.shell} ${styles.advisorGrid}`}>
                {advisorCards.map((card) => (
                  <article key={card.title} className={styles.advisorCard}>
                    <span className={styles.advisorIcon}>
                      <img src={advisorIcons[card.icon]} alt="" />
                    </span>
                    <h4>{card.title} {card.badge ? <span className={styles.newBadge}>{card.badge}</span> : null}</h4>
                    <p>{card.body}</p>
                    <a href="#" className={styles.advisorLink}>{card.link} <span aria-hidden="true">&#8250;</span></a>
                  </article>
                ))}
              </div>
            </section>

            <section className={styles.insightsSection}>
              <div className={styles.shell}>
                <div className={styles.insightsHeaderMark} />
                <h3 className={styles.insightsTitle}>Investing strategies and insights</h3>
                <div className={styles.insightsGrid}>
                  {insightsCards.map((card) => (
                    <article key={card.title} className={styles.insightCard}>
                      <div className={styles.insightImage} style={{ backgroundImage: `url('${card.imageUrl}')` }} />
                      <div className={styles.insightBody}>
                        <h4>{card.title}</h4>
                        <p>{card.body}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </main>
        ) : (
          <>
            <main className={`${styles.heroArea} ${!isBusiness ? styles.heroAreaPersonal : ""}`}>
              <div className={`${styles.shell} ${styles.heroGrid}`}>
                <section className={styles.signInCard} aria-label="Sign on panel">
                  <h2>{timeGreeting}</h2>
                  <p className={styles.subtitle}>Sign on to manage your accounts.</p>

                  <div className={styles.fieldWrap}>
                    <label htmlFor="username">Username</label>
                    <input
                      id="username"
                      type="text"
                      value={username}
                      onChange={(event) => setUsername(event.target.value)}
                    />
                  </div>

                  <div className={styles.fieldWrap}>
                    <label htmlFor="password">Password</label>
                    <div className={styles.passwordRow}>
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                      />
                      <button
                        type="button"
                        className={styles.showBtn}
                        onClick={() => setShowPassword((current) => !current)}
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <div className={styles.checkboxRow}>
                    <input id="save-user" type="checkbox" />
                    <label htmlFor="save-user">Save username</label>
                  </div>

                  <div className={styles.actionsRow}>
                    <button
                      type="button"
                      className={styles.signOnBtn}
                      onClick={handleSignIn}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Signing In..." : "Sign On"}
                    </button>
                  </div>

                  <a href="#" className={styles.passkeyRow}>Sign on with a passkey</a>
                  <a href="#" className={styles.passkeyRow}>Forgot username or password?</a>
                  <a href="#" className={styles.passkeyRow}>Privacy, Cookies and Legal</a>
                </section>

                <section className={styles.promoSection} aria-label="Promotion">
                  <h2 className={styles.promoHeading}>
                    {isBusiness ? (
                      <>
                        Earn a $400 business
                        <br />
                        checking bonus
                      </>
                    ) : (
                      <>
                        $325 checking
                        <br />
                        bonus on us
                      </>
                    )}
                  </h2>
                  <p className={styles.promoText}>
                    {isBusiness ? (
                      <>
                        Switch to a business checking account
                        <br />
                        and access a range of services
                      </>
                    ) : (
                      <>
                        New customers open an eligible checking account
                        <br />
                        with qualifying direct deposits
                      </>
                    )}
                  </p>
                  <button type="button" className={styles.getStartedBtn}>
                    {isBusiness ? "Get started >>" : "Get started"}
                  </button>
                </section>

                <aside className={styles.offerBox} aria-label="Offer amount">
                  <div className={styles.offerInner}>
                    {isBusiness ? (
                      <>
                        <span className={styles.offerAmount}>$400</span>
                        <span className={styles.offerCash}>CASH BONUS</span>
                        <span className={styles.offerFor}>for your business</span>
                      </>
                    ) : (
                      <>
                        <span className={styles.offerEnjoy}>Enjoy</span>
                        <span className={styles.offerAmountPersonal}>$325</span>
                      </>
                    )}
                  </div>
                </aside>
              </div>
            </main>

            {isBusiness ? (
              <>
                <section className={styles.businessTopSection}>
                  <div className={`${styles.shell} ${styles.businessTopGrid}`}>
                    {businessTopCards.map((card) => (
                      <article key={card.title} className={styles.businessTopCard}>
                        <span className={`${styles.businessTopIcon} ${styles[`businessTopIcon${card.icon[0].toUpperCase()}${card.icon.slice(1)}`]}`} aria-hidden="true" />
                        <h3>{card.title}</h3>
                        <p>{card.body}</p>
                        <a href="#">{card.linkText} <span aria-hidden="true">&#8250;</span></a>
                      </article>
                    ))}
                  </div>
                </section>

                <section className={styles.businessHelpSection}>
                  <div className={styles.shell}>
                    <div
                      className={styles.businessHelpHero}
                      style={{
                        backgroundImage:
                          "linear-gradient(90deg, rgba(245,245,245,0.94) 0%, rgba(245,245,245,0.88) 34%, rgba(245,245,245,0.2) 62%, rgba(245,245,245,0.02) 100%), url('https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=2200&q=80')",
                      }}
                    >
                      <div className={styles.businessHelpCopy}>
                        <h3>
                          Get help finding
                          <br />
                          products and services
                          <br />
                          for your business
                        </h3>
                        <p>
                          Use our Product Selector to find options
                          <br />
                          for your business needs
                        </p>
                        <button type="button">Get started</button>
                      </div>
                    </div>
                  </div>
                </section>

                <section className={styles.businessWhySection}>
                  <div className={styles.shell}>
                    <h3>Why choose Wells Fargo?</h3>
                    <div className={styles.businessWhyGrid}>
                      {businessWhyCards.map((card) => (
                        <article key={card.title} className={styles.businessWhyCard}>
                          <div className={styles.businessWhyImage} style={{ backgroundImage: `url('${card.imageUrl}')` }} />
                          <div className={styles.businessWhyBody}>
                            <h4>{card.title}</h4>
                            <p>{card.body}</p>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </section>

                <section className={styles.businessZelleSection}>
                  <img src="/zelle.png" alt="Zelle" className={styles.businessZelleImage} />
                </section>

                <section className={styles.businessResourcesSection}>
                  <div className={styles.shell}>
                    <h3>Business resources</h3>
                    <div className={styles.businessResourcesGrid}>
                      {businessResourceCards.map((card) => (
                        <article key={card.title} className={styles.businessResourceCard}>
                          <div className={styles.businessResourceImage} style={{ backgroundImage: `url('${card.imageUrl}')` }} />
                          <div className={styles.businessResourceBody}>
                            <h4>{card.title}</h4>
                            <p>{card.body}</p>
                            {card.buttonText ? <button type="button">{card.buttonText}</button> : null}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </section>

                <section className={styles.businessHelpLinksSection}>
                  <div className={styles.shell}>
                    <h3 className="mt-6">How can we help?</h3>
                    <div className={styles.businessHelpLinksRow}>
                      <a href="#"><span className={styles.helpIcon}>◉</span>Find a location <span className={styles.helpCaret}>⌄</span></a>
                      <a href="#"><span className={styles.helpIcon}>◉</span>Make an appointment</a>
                      <a href="#"><span className={styles.helpIcon}>◉</span>Quick help <span className={styles.helpCaret}>⌄</span></a>
                    </div>

                    <div className={styles.businessFaqWrap}>
                      <h4>Popular FAQs</h4>
                      <a href="#" className={styles.businessFaqItem}>
                        <span>How do I find my routing and account numbers?</span>
                        <span aria-hidden="true">&#8250;</span>
                      </a>
                      <a href="#" className={styles.businessFaqItem}>
                        <span>Is there a fee for Zelle?</span>
                        <span aria-hidden="true">&#8250;</span>
                      </a>
                      <a href="#" className={styles.businessFaqItem}>
                        <span>How do I report suspected fraud?</span>
                        <span aria-hidden="true">&#8250;</span>
                      </a>
                    </div>

                    <div className={styles.businessDisclosureText}>
                      <p>
                        1. Enrollment with Zelle through Wells Fargo Online or Wells Fargo Business Online is required. Terms and conditions apply. To send or receive money with Zelle both parties must have an eligible checking or savings account enrolled with Zelle through their bank. Transactions between enrolled users typically occur in minutes. For your protection, Zelle should only be used for sending money to friends, family, or others you trust.
                      </p>
                      <p>
                        Android, Google Play, Chrome, Pixel and other marks are trademarks of Google LLC.
                      </p>
                      <p>
                        Apple, the Apple logo, Apple Pay, Apple Watch, Face ID, iCloud Keychain, iPad, iPad Pro, iPhone, iTunes, Mac, Safari, and Touch ID are trademarks of Apple Inc., registered in the U.S. and other countries. Apple Wallet is a trademark of Apple Inc. App Store is a service mark of Apple Inc.
                      </p>
                      <p>Merchant Services are provided by Wells Fargo Bank, N.A.</p>
                      <p>
                        When you use a Wells Fargo Bank deposit account for settlement or other Merchant Services purposes, you must use a Wells Fargo Bank business or commercial deposit account. Deposit products offered by Wells Fargo Bank, N.A. Member FDIC. Merchant Services are subject to application, credit review of the business and its owners, and approval.
                      </p>
                      <p>
                        Zelle and the Zelle related marks are wholly owned by Early Warning Services, LLC and are used herein under license.
                      </p>
                      <p>Deposit products offered by Wells Fargo Bank, N.A. Member FDIC.</p>
                      <p className={styles.ehlRow}>Equal Housing Lender</p>
                    </div>
                  </div>
                </section>
              </>
            ) : null}

            {isPersonal ? (
              <>
                <section className={styles.personalTopSection}>
                  <div className={`${styles.shell} ${styles.personalTopGrid}`}>
                    {personalTopCards.map((card) => (
                      <article key={card.title} className={styles.personalTopCard}>
                        <span className={`${styles.personalTopIcon} ${styles[`personalTopIcon${card.icon[0].toUpperCase()}${card.icon.slice(1)}`]}`} aria-hidden="true" />
                        <h3>{card.title}</h3>
                        {card.body ? <p>{card.body}</p> : <p className={styles.personalTopEmpty}>&nbsp;</p>}
                        <a href="#">{card.linkText} <span aria-hidden="true">&#8250;</span></a>
                      </article>
                    ))}
                  </div>
                </section>

                <section className={styles.personalLimitedSection}>
                  <img src="/limited.png" alt="Limited time offers" className={styles.personalLimitedImage} />
                </section>

                <section className={styles.personalGuidanceSection}>
                  <div className={styles.shell}>
                    <h3>Financial guidance and support</h3>
                    <div className={styles.personalGuidanceGrid}>
                      {personalGuidanceCards.map((card) => (
                        <article key={card.title} className={styles.personalGuidanceCard}>
                          <div className={styles.personalGuidanceImage} style={{ backgroundImage: `url('${card.imageUrl}')` }} />
                          <div className={styles.personalGuidanceBody}>
                            <h4>{card.title}</h4>
                            <p>{card.body}</p>
                            <button type="button">{card.buttonText}</button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </section>

                <section className={styles.personalMobileAppSection}>
                  <img src="/mobileapp.png" alt="Mobile app" className={styles.personalMobileAppImage} />
                </section>
              </>
            ) : null}
          </>
        )}

        <footer className={styles.menuFooter}>
         
          <div className={`${styles.shell} ${styles.menuFooterLegal}`}>
            <p>
              Wells Fargo Corporate & Investment Banking (CIB) and Wells Fargo Securities (WFS) are the trade names used for the
              corporate banking, capital markets, and investment banking services of Wells Fargo & Company and its subsidiaries,
              including but not limited to Wells Fargo Securities, LLC, member of NYSE, FINRA, NFA, and SIPC.
            </p>
            <p>RO-4041158</p>
            <p>LRC-1124</p>
          </div>
          <div className={styles.menuFooterLinksWrap}>
            <div className={`${styles.shell} ${styles.menuFooterLinks}`}>
              <a href="#">Privacy, Cookies, Security & Legal</a>
              <a href="#">Do Not Sell or Share My Personal Information</a>
              <a href="#">Notice of Data Collection</a>
              <a href="#">General Terms of Use</a>
              <a href="#">Report Fraud</a>
              <a href="#">Sitemap</a>
              <a href="#">Home</a>
              <a href="#">About Wells Fargo</a>
              <a href="#">Careers</a>
              <a href="#">Inclusion & Accessibility</a>
            </div>
            <div className={`${styles.shell} ${styles.menuFooterCopy}`}>© 1999 - 2026 Wells Fargo. NMLSR ID 399801</div>
          </div>
        </footer>
      </div>

      <MessageModal open={Boolean(modalMessage)} message={modalMessage} onClose={handleCloseModal} />
    </>
  );
}
