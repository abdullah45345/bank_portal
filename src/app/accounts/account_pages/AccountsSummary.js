"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import GuestSessionGuard from "@/components/GuestSessionGuard";
import SignOffLink from "@/components/SignOffLink";
import { statementsData } from "@/lib/statements";

import styles from "./accounts.module.css";

const topMenus = [
  {
    id: "accounts",
    label: "Accounts",
    options: ["Account Summary", "Statements", "Routing Numbers"],
  },
  {
    id: "brokerage",
    label: "Brokerage",
    options: ["Portfolio", "Market News", "Trade Center"],
  },
  {
    id: "transfer",
    label: "Transfer & Pay",
    options: ["Transfer Money", "Bill Pay", "Zelle"],
  },
  {
    id: "plan",
    label: "Plan & Learn",
    options: ["Financial Planning", "Goals", "Insights"],
  },
  {
    id: "security",
    label: "Security & Support",
    options: ["Security Center", "Support Topics", "Contact Us"],
  },
];

const accountOptions = [
  "NEW GENERATION CLOTHING L.L.C. Accounts",
  "N.G.C. Payroll Operating Accounts",
  "N.G.C. Reserve Accounts",
];

const guestRestrictedTopMenuIds = new Set(["brokerage", "transfer", "plan", "security"]);
const SESSION_IDLE_TIMEOUT_MS = 5 * 60 * 1000;

// Get current balance from the last statement
const currentBalance = statementsData.length > 0 
  ? statementsData[statementsData.length - 1].ending_balance 
  : 0;

export default function AccountsPage() {
  const [openMenu, setOpenMenu] = useState(null);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [welcomeMenuOpen, setWelcomeMenuOpen] = useState(false);
  const [idleSessionPromptOpen, setIdleSessionPromptOpen] = useState(false);
  const [guestFeatureModalLoading, setGuestFeatureModalLoading] = useState(false);
  const [guestFeatureModalOpen, setGuestFeatureModalOpen] = useState(false);
  const [welcomeProfileOpen, setWelcomeProfileOpen] = useState(false);
  const [welcomeAccountSettingsOpen, setWelcomeAccountSettingsOpen] = useState(false);
  const [welcomeManageAccessOpen, setWelcomeManageAccessOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(accountOptions[0]);
  const wrapperRef = useRef(null);
  const guestModalTimerRef = useRef(null);
  const idleSessionTimerRef = useRef(null);

  const clearIdleSessionTimer = () => {
    if (idleSessionTimerRef.current) {
      clearTimeout(idleSessionTimerRef.current);
      idleSessionTimerRef.current = null;
    }
  };

  const armIdleSessionTimer = () => {
    clearIdleSessionTimer();
    idleSessionTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
      setAccountMenuOpen(false);
      setWelcomeMenuOpen(false);
      setIdleSessionPromptOpen(true);
    }, SESSION_IDLE_TIMEOUT_MS);
  };

  const continueSession = () => {
    setIdleSessionPromptOpen(false);
    armIdleSessionTimer();
  };

  const closeGuestFeatureModal = () => {
    if (guestModalTimerRef.current) {
      clearTimeout(guestModalTimerRef.current);
      guestModalTimerRef.current = null;
    }
    setGuestFeatureModalLoading(false);
    setGuestFeatureModalOpen(false);
  };

  useEffect(() => {
    const onDocumentClick = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpenMenu(null);
        setAccountMenuOpen(false);
        setWelcomeMenuOpen(false);
      }
    };

    const onEscape = (event) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setAccountMenuOpen(false);
        setWelcomeMenuOpen(false);
        if (idleSessionPromptOpen) {
          continueSession();
        }
        closeGuestFeatureModal();
      }
    };

    document.addEventListener("mousedown", onDocumentClick);
    document.addEventListener("keydown", onEscape);

    return () => {
      document.removeEventListener("mousedown", onDocumentClick);
      document.removeEventListener("keydown", onEscape);
      if (guestModalTimerRef.current) {
        clearTimeout(guestModalTimerRef.current);
      }
    };
  }, [idleSessionPromptOpen]);

  useEffect(() => {
    const activityEvents = ["mousedown", "mousemove", "keydown", "scroll", "touchstart"];

    const onActivity = () => {
      if (idleSessionPromptOpen) {
        return;
      }
      armIdleSessionTimer();
    };

    activityEvents.forEach((eventName) => {
      window.addEventListener(eventName, onActivity, { passive: true });
    });

    armIdleSessionTimer();

    return () => {
      activityEvents.forEach((eventName) => {
        window.removeEventListener(eventName, onActivity);
      });
      clearIdleSessionTimer();
    };
  }, [idleSessionPromptOpen]);

  const toggleTopMenu = (id) => {
    setAccountMenuOpen(false);
    setWelcomeMenuOpen(false);
    setOpenMenu((current) => (current === id ? null : id));
  };

  const toggleAccountMenu = () => {
    setOpenMenu(null);
    setWelcomeMenuOpen(false);
    setAccountMenuOpen((current) => !current);
  };

  const toggleWelcomeMenu = () => {
    setOpenMenu(null);
    setAccountMenuOpen(false);
    setWelcomeMenuOpen((current) => !current);
  };

  const openGuestFeatureModal = (event) => {
    if (event?.preventDefault) {
      event.preventDefault();
    }

    setOpenMenu(null);
    setAccountMenuOpen(false);
    setWelcomeMenuOpen(false);

    if (guestModalTimerRef.current) {
      clearTimeout(guestModalTimerRef.current);
    }

    setGuestFeatureModalOpen(false);
    setGuestFeatureModalLoading(true);

    guestModalTimerRef.current = setTimeout(() => {
      setGuestFeatureModalLoading(false);
      setGuestFeatureModalOpen(true);
      guestModalTimerRef.current = null;
    }, 800);
  };

  const deals = [
    { merchant: "ORKIN", cashBack: "$30 cash back", expires: "Expires 03/31/26", tag: "" },
    {
      merchant: "litter.robot",
      cashBack: "5% cash back",
      expires: "Expires 05/02/26",
      tag: "Online Only",
    },
    { merchant: "Lume", cashBack: "10% cash back", expires: "Expires 03/31/26", tag: "Online Only" },
  ];

  return (
    <GuestSessionGuard>
      <main className={styles.page} ref={wrapperRef}>
        <header className={styles.topHeader}>
          <div className={`${styles.shell} ${styles.topRow}`}>
            <h1 className={styles.brand}>WELLS FARGO</h1>

            <div className={styles.utility}>
              <button type="button" className={styles.iconBtn} aria-label="Search">
                <span className={styles.searchIcon} aria-hidden="true" />
              </button>
              <span className={styles.sep} aria-hidden="true" />

              <button type="button" className={styles.iconBtn} aria-label="Messages">
                <span className={styles.mailIcon} aria-hidden="true">
                  <span className={styles.badge}>3</span>
                </span>
              </button>
              <span className={styles.sep} aria-hidden="true" />

              <div className={styles.utilityAction}>
                <Lock className={styles.signOffLock} aria-hidden="true" strokeWidth={2.2} />
                <SignOffLink className={styles.utilityLink} />
              </div>
              <span className={styles.sep} aria-hidden="true" />

              <button
                type="button"
                className={`${styles.utilityAction} ${styles.welcomeTrigger}`}
                aria-label="Welcome menu"
                aria-expanded={welcomeMenuOpen}
                onClick={toggleWelcomeMenu}
              >
                <span className={styles.userBubble} aria-hidden="true" />
                <span className={styles.utilityLink}>Welcome</span>
                <span
                  className={`${styles.chevLight} ${welcomeMenuOpen ? styles.chevLightOpen : ""}`}
                  aria-hidden="true"
                />
              </button>

              {welcomeMenuOpen ? (
                <section className={styles.welcomeDropdown} aria-label="Welcome menu panel">
                  <div className={styles.welcomeHeadCard}>
                 
                  </div>

                  <div className={styles.welcomeArrow} aria-hidden="true" />

                  <div className={styles.welcomePanelBody}>
                    <div className={styles.welcomeSigninInfo}>Your last sign on was March 8, 2026 at 9:49 p.m. EEST</div>

                    <a href="#" className={`${styles.welcomeRow} ${styles.welcomeActiveRow}`}>
                      Message Center
                    </a>

                    <a href="#" className={styles.welcomeRow}>
                      <span>Locations</span>
                      <span className={styles.welcomeLocationIcon} aria-hidden="true" />
                    </a>

                    <a href="#" className={styles.welcomeRow}>Language Preference</a>

                    <button
                      type="button"
                      className={styles.welcomeRowBtn}
                      aria-expanded={welcomeProfileOpen}
                      onClick={() => setWelcomeProfileOpen((current) => !current)}
                    >
                      <span>My Profile</span>
                      <span className={`${styles.welcomeRowCaret} ${welcomeProfileOpen ? styles.welcomeRowCaretOpen : ""}`} aria-hidden="true" />
                    </button>

                    {welcomeProfileOpen ? (
                      <div className={styles.welcomeSubList}>
                        <a href="#" onClick={openGuestFeatureModal}>Change Privacy Preferences</a>
                        <a href="#" onClick={openGuestFeatureModal}>Update Contact Information</a>
                        <a href="#" onClick={openGuestFeatureModal}>Change Username</a>
                        <a href="#" onClick={openGuestFeatureModal}>Change Password</a>
                        <a href="#" onClick={openGuestFeatureModal}>Nickname Accounts</a>
                      </div>
                    ) : null}

                    <a href="#" className={styles.welcomeRow} onClick={openGuestFeatureModal}>My Business Information</a>

                    <button
                      type="button"
                      className={styles.welcomeRowBtn}
                      aria-expanded={welcomeAccountSettingsOpen}
                      onClick={() => setWelcomeAccountSettingsOpen((current) => !current)}
                    >
                      <span>Account Settings</span>
                      <span className={`${styles.welcomeRowCaret} ${welcomeAccountSettingsOpen ? styles.welcomeRowCaretOpen : ""}`} aria-hidden="true" />
                    </button>

                    {welcomeAccountSettingsOpen ? (
                      <div className={styles.welcomeSubList}>
                        <a href="#" onClick={openGuestFeatureModal}>Manage Alerts</a>
                        <a href="#" onClick={openGuestFeatureModal}>View Account &amp; Card Profile</a>
                        <a href="#" onClick={openGuestFeatureModal}>Manage Delivery Preferences</a>
                        <a href="#" onClick={openGuestFeatureModal}>Text Banking</a>
                      </div>
                    ) : null}

                    <button
                      type="button"
                      className={styles.welcomeRowBtn}
                      aria-expanded={welcomeManageAccessOpen}
                      onClick={() => setWelcomeManageAccessOpen((current) => !current)}
                    >
                      <span>Manage Access</span>
                      <span className={`${styles.welcomeRowCaret} ${welcomeManageAccessOpen ? styles.welcomeRowCaretOpen : ""}`} aria-hidden="true" />
                    </button>

                    {welcomeManageAccessOpen ? (
                      <div className={styles.welcomeSubList}>
                        <a href="#" onClick={openGuestFeatureModal}>Order RSA SecurID Device</a>
                        <a href="#" onClick={openGuestFeatureModal}>Sign On with 2-Step Verification</a>
                        <a href="#" onClick={openGuestFeatureModal}>Use Account Access Manager</a>
                        <a href="#" onClick={openGuestFeatureModal}>Manage Connected Apps</a>
                        <a href="#" onClick={openGuestFeatureModal}>Manage Business Administrators</a>
                      </div>
                    ) : null}
                  </div>
                </section>
              ) : null}
            </div>
          </div>
          <div className={styles.goldLine} />
        </header>

        <nav className={styles.mainNavWrap} aria-label="Primary">
          <div className={`${styles.shell} ${styles.mainNav}`}>
            {topMenus.map((menu) => (
              <div className={styles.navItem} key={menu.id}>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={() => toggleTopMenu(menu.id)}
                  aria-expanded={openMenu === menu.id}
                  aria-haspopup="menu"
                >
                  {menu.label}
                  <span className={styles.chev} aria-hidden="true" />
                </button>

                {openMenu === menu.id ? (
                  <div className={styles.dropdown} role="menu" aria-label={menu.label}>
                    {menu.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={styles.dropOption}
                        role="menuitem"
                        onClick={() => {
                          if (guestRestrictedTopMenuIds.has(menu.id)) {
                            openGuestFeatureModal();
                            return;
                          }
                          setOpenMenu(null);
                        }}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </nav>

        <section className={styles.breadcrumb}>
          <div className={`${styles.shell} ${styles.breadRow}`}>
            <span className={styles.home} aria-hidden="true" />
            <span>Account Summary</span>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.content}`}>
          <div className={styles.mainCol}>
            <div className={styles.summaryTop}>
              <div className={styles.summaryHeaderRow}>
                <h2 className={styles.h1}>Account Summary</h2>

                <div className={styles.pageTitleLinks}>
                  <button type="button" className={styles.customizeBtn}>
                    <span className={styles.settingsGlyph} aria-hidden="true" />
                    <span>Customize</span>
                  </button>

                  <button type="button" className={`${styles.displayBtn} ${styles.displayBtnActive}`} aria-label="Tile view selected">
                    <span className={styles.squareIcon} aria-hidden="true" />
                  </button>

                  <button type="button" className={styles.displayBtn} aria-label="List view">
                    <span className={styles.linesIcon} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className={styles.viewSelectorRow}>
                <div className={styles.accountPick}>
                  <div className={styles.accountSelectorWrap}>
                    <button
                      type="button"
                      className={styles.accountBtn}
                      onClick={toggleAccountMenu}
                      aria-expanded={accountMenuOpen}
                      aria-haspopup="menu"
                    >
                      {selectedAccount}
                      <span className={styles.accountSelectorChev} aria-hidden="true" />
                    </button>

                    {accountMenuOpen ? (
                      <div className={styles.dropdown} role="menu" aria-label="Choose account">
                        {accountOptions.map((option) => (
                          <button
                            key={option}
                            type="button"
                            className={styles.dropOption}
                            role="menuitem"
                            onClick={() => {
                              setSelectedAccount(option);
                              setAccountMenuOpen(false);
                            }}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <a href="#" className={styles.defaultLink}>
                    Set as default
                  </a>
                </div>
              </div>
            </div>

            <article className={styles.checkingCard}>
              <div className={styles.cardTop}>
                <div className={styles.cardLeft}>
                  <div className={styles.cardIcon} aria-hidden="true" />
                  <div>
                    <h3 className={styles.cardTitle}>BUSINESS CHECKING</h3>
                    <div className={styles.acctId}>...8769</div>
                  </div>
                </div>

                <div className={styles.cardAmount}>
                  <a href="#/accounts/home/accountdetails" className={styles.balanceLink}>
                    {currentBalance.toLocaleString("en-US", { style: "currency", currency: "USD" })}
                  </a>
						
                  <p className={styles.balanceNote}>Available balance</p>
                </div>

                <div className={styles.moreCol}>:</div>
              </div>

              <div className={styles.alertBar}>
                <div className={styles.clock} aria-hidden="true" />
                <div className={styles.alertText}>
                  Your BUSINESS CHECKING ...8769 has been overdrawn since February 3, 2026.
                </div>
                <button type="button" className={styles.manageBtn}>
                  Manage Transfers
                </button>
              </div>
            </article>

            <section className={styles.tiles}>
              <article className={styles.tile}>
                <h3>Find a credit card</h3>
                <p>Choose from cash rewards, low intro rate and more</p>
              </article>

              <article className={styles.tile}>
                <h3>Earn 60K bonus pts.</h3>
                <p>with the Autograph Journey Credit Card</p>
              </article>

              <article className={styles.tile}>
                <h3>Settle up fast</h3>
                <p>Easily send money with Zelle</p>
              </article>
            </section>

            <section className={styles.dealsPanel}>
              <header className={styles.dealsHead}>
                <h3>
                  My Wells Fargo Deals <span className={styles.helpMark}>?</span>
                </h3>
                <a href="#" className={styles.moreDeals}>
                  More Deals (9+)
                </a>
              </header>

              <div className={styles.dealsGrid}>
                {deals.map((deal) => (
                  <article key={deal.merchant} className={styles.dealCard}>
                    <div className={styles.dealLogo}>{deal.merchant}</div>
                    <div className={styles.dealBody}>
                      <p className={styles.dealCash}>{deal.cashBack}</p>
                      <p className={styles.dealExp}>{deal.expires}</p>
                      {deal.tag ? <p className={styles.dealTag}>{deal.tag}</p> : null}
                      <a href="#" className={styles.activate}>
                        + Activate
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              <a href="#" className={styles.termsLink}>
                Terms and Conditions
              </a>
            </section>

            <section className={styles.disclosures}>
              <h3>Account Disclosures</h3>
              <p>Deposit products offered by Wells Fargo Bank, N.A. Member FDIC.</p>
              <p>Wells Fargo, PO Box 1018, Minneapolis, MN 55480</p>
            </section>
          </div>

          <aside className={styles.sideCol}>
            <article className={styles.topAd}>
              <span className={`${styles.arrow} ${styles.leftArrow}`} aria-hidden="true">
                &lt;
              </span>
              <span className={`${styles.arrow} ${styles.rightArrow}`} aria-hidden="true">
                &gt;
              </span>
              <div>
                <div className={styles.adCard} aria-hidden="true" />
                <h3>Enjoy 21 months</h3>
                <p>of our lowest intro APR with the Reflect Card</p>
                <div className={styles.dots}>
                  <span className={styles.dot} />
                  <span className={styles.dotActive} />
                  <span className={styles.dot} />
                </div>
              </div>
            </article>

            <article className={styles.zelleAd}>
              <div className={styles.zelleInner}>
                <h4>Send money on the spot</h4>
                <p>Scan code to get it in the app now.</p>
                <div className={styles.zellePhone} aria-hidden="true" />
              </div>
            </article>

            <section className={styles.securityPanel}>
              <header className={styles.securityHead}>
                <span className={styles.shield} aria-hidden="true" />
                <h4>Security Tools</h4>
              </header>
              <a href="#" className={styles.securityLink}>
                <span>Visit the Security Center</span>
                <span aria-hidden="true">&gt;</span>
              </a>
              <a href="#" className={styles.securityLink}>
                <span>Manage your mobile number</span>
                <span aria-hidden="true">&gt;</span>
              </a>
            </section>

            <section className={styles.securityPanel}>
              <header className={styles.securityHead}>
                <span className={styles.planIcon} aria-hidden="true" />
                <h4>Planning &amp; Tools</h4>
              </header>
              <a href="#" className={styles.securityLink}>
                <span>View your FICO<sup>&reg;</sup> Credit Score</span>
                <span aria-hidden="true">&gt;</span>
              </a>
            </section>

            <section className={styles.securityPanel}>
              <header className={styles.securityHead}>
                <span className={styles.offerIcon} aria-hidden="true" />
                <h4>Service offers</h4>
              </header>
              <a href="#" className={styles.securityLink}>
                <span>Zelle<sup>&reg;</sup>, a fast way to pay</span>
                <span aria-hidden="true">&gt;</span>
              </a>
            </section>

            <section className={styles.securityPanel}>
              <header className={styles.securityHead}>
                <span className={styles.feedbackIcon} aria-hidden="true" />
                <h4>Give Us Feedback</h4>
              </header>
              <a href="#" className={styles.securityLink}>
                <span>Help us improve your experience</span>
                <span aria-hidden="true">&gt;</span>
              </a>
            </section>
          </aside>
        </section>

        <footer className={styles.pageFooter}>
          <div className={styles.footerBrand}>Wells Fargo Business Online<sup>&reg;</sup></div>

          <div className={styles.footerRow}>
            <a href="#">Privacy, Cookies, Security &amp; Legal</a>
            <span aria-hidden="true">|</span>
            <a href="#">Notice of Data Collection</a>
            <span aria-hidden="true">|</span>
            <a href="#">Do Not Sell or Share My Personal Information</a>
          </div>

          <div className={styles.footerRow}>
            <a href="#">Online Access Agreement</a>
            <span aria-hidden="true">|</span>
            <a href="#">Give Us Feedback</a>
            <span aria-hidden="true">|</span>
            <a href="#">Contact Us</a>
            <span aria-hidden="true">|</span>
            <a href="#">Locations</a>
            <span aria-hidden="true">|</span>
            <SignOffLink className={styles.footerSignOff} />
          </div>
        </footer>

        {guestFeatureModalLoading || guestFeatureModalOpen ? (
          <div className={styles.guestModalOverlay} role="presentation" onClick={closeGuestFeatureModal}>
            {guestFeatureModalLoading ? (
              <section className={styles.guestLoaderCard} role="status" aria-live="polite" onClick={(event) => event.stopPropagation()}>
                <div className={styles.guestLoaderAccent} aria-hidden="true" />
                <div className={styles.guestLoaderSpinner} aria-hidden="true" />
                <p className={styles.guestLoaderText}>Checking guest access...</p>
              </section>
            ) : (
              <section
                className={styles.guestModal}
                role="dialog"
                aria-modal="true"
                aria-labelledby="guest-modal-title"
                onClick={(event) => event.stopPropagation()}
              >
                <div className={styles.guestModalAccent} aria-hidden="true" />
                <h3 id="guest-modal-title" className={styles.guestModalTitle}>Feature Restricted</h3>
                <p className={styles.guestModalText}>
                  Guest login features are not enabled for this feature. Please contact the owner for access.
                </p>
                <p className={styles.guestModalText}>
                  If you are the account owner, guest access can be changed in Settings during normal login.
                </p>
                <button
                  type="button"
                  className={styles.guestModalButton}
                  onClick={closeGuestFeatureModal}
                >
                  Close
                </button>
              </section>
            )}
          </div>
        ) : null}

        {idleSessionPromptOpen ? (
          <div className={styles.sessionTimeoutOverlay} role="presentation">
            <section
              className={styles.sessionTimeoutModal}
              role="dialog"
              aria-modal="true"
              aria-labelledby="session-timeout-title"
            >
              <h3 id="session-timeout-title" className={styles.sessionTimeoutTitle}>
                Do you want to continue your session?
              </h3>
              <p className={styles.sessionTimeoutText}>
                For security reasons, your session will time out unless you continue.
              </p>
              <button type="button" className={styles.sessionTimeoutButton} onClick={continueSession}>
                Continue Session
              </button>
            </section>
          </div>
        ) : null}
      </main>
    </GuestSessionGuard>
  );
}
