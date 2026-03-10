"use client";

import { Lock } from "lucide-react";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";

import GuestSessionGuard from "@/components/GuestSessionGuard";
import SignOffLink from "@/components/SignOffLink";
import { statementsData } from "@/lib/statements";

import styles from "./start.module.css";

const primaryTabs = ["Activity", "Interest"];
const activityTabs = ["Transactions", "Deposits", "Checks", "Withdrawals", "Declines"];

// Transform imported statements data into transaction format
const transactions = statementsData.flatMap((statement) =>
	statement.transactions.map((tx, index) => ({
		id: `tx-${statement.file.replace(/\W/g, "-")}-${index}`,
		date: tx.date,
		description: tx.description,
		deposits: tx.type === "credit" ? `$${tx.amount.toFixed(2)}` : "",
		withdrawals: tx.type === "debit" ? `$${tx.amount.toFixed(2)}` : "",
		type: tx.type === "credit" ? "deposits" : "withdrawals",
		detail: {
			file: statement.file,
			account_number: statement.account_number,
			current_balance: tx.current_balance,
			amount: tx.amount,
			transactionType: tx.type,
		},
	}))
).sort((a, b) => {
	// Sort by date in descending order (newest first)
	const dateA = new Date(a.date);
	const dateB = new Date(b.date);
	return dateB - dateA;
});

const SESSION_IDLE_TIMEOUT_MS = 5 * 60 * 1000;

export default function AccountDetailsPage() {
	const [activePrimaryTab, setActivePrimaryTab] = useState("Activity");
	const [activeActivityTab, setActiveActivityTab] = useState("Transactions");
	const [expandedRows, setExpandedRows] = useState(() => new Set());
	const [loadingRows, setLoadingRows] = useState(() => new Set());
	const [loadedRows, setLoadedRows] = useState(() => new Set());
	const [sessionPromptOpen, setSessionPromptOpen] = useState(false);
	const idleTimerRef = useRef(null);
	const accordionLoadTimersRef = useRef({});

	const clearIdleTimer = () => {
		if (idleTimerRef.current) {
			clearTimeout(idleTimerRef.current);
			idleTimerRef.current = null;
		}
	};

	const armIdleTimer = () => {
		clearIdleTimer();
		idleTimerRef.current = setTimeout(() => {
			setSessionPromptOpen(true);
		}, SESSION_IDLE_TIMEOUT_MS);
	};

	useEffect(() => {
		const activityEvents = ["mousedown", "mousemove", "keydown", "scroll", "touchstart"];
		const onActivity = () => {
			if (sessionPromptOpen) {
				return;
			}
			armIdleTimer();
		};

		activityEvents.forEach((eventName) => {
			window.addEventListener(eventName, onActivity, { passive: true });
		});

		armIdleTimer();

		return () => {
			activityEvents.forEach((eventName) => {
				window.removeEventListener(eventName, onActivity);
			});
			clearIdleTimer();
		};
	}, [sessionPromptOpen]);

	useEffect(() => {
		return () => {
			Object.values(accordionLoadTimersRef.current).forEach((timerId) => {
				clearTimeout(timerId);
			});
		};
	}, []);

	const continueSession = () => {
		setSessionPromptOpen(false);
		armIdleTimer();
	};

	const visibleTransactions = useMemo(() => {
		if (activePrimaryTab !== "Activity") {
			return [];
		}
		if (activeActivityTab === "Transactions") {
			return transactions;
		}
		const filter = activeActivityTab.toLowerCase();
		return transactions.filter((tx) => tx.type === filter);
	}, [activePrimaryTab, activeActivityTab]);

	const totals = useMemo(() => {
		let totalDeposits = 0;
		let totalWithdrawals = 0;

		visibleTransactions.forEach((tx) => {
			if (tx.deposits) {
				totalDeposits += parseFloat(tx.deposits.replace(/[$,]/g, ""));
			}
			if (tx.withdrawals) {
				totalWithdrawals += parseFloat(tx.withdrawals.replace(/[$,]/g, ""));
			}
		});

		return {
			deposits: totalDeposits.toLocaleString("en-US", { style: "currency", currency: "USD" }),
			withdrawals: totalWithdrawals.toLocaleString("en-US", { style: "currency", currency: "USD" }),
		};
	}, [visibleTransactions]);

	const toggleAccordionRow = (rowId) => {
		const isOpeningFirstTime = !expandedRows.has(rowId) && !loadedRows.has(rowId);

		if (isOpeningFirstTime) {
			if (accordionLoadTimersRef.current[rowId]) {
				clearTimeout(accordionLoadTimersRef.current[rowId]);
			}

			setLoadingRows((current) => {
				const next = new Set(current);
				next.add(rowId);
				return next;
			});

			accordionLoadTimersRef.current[rowId] = setTimeout(() => {
				setLoadingRows((current) => {
					const next = new Set(current);
					next.delete(rowId);
					return next;
				});
				setLoadedRows((current) => {
					const next = new Set(current);
					next.add(rowId);
					return next;
				});
				delete accordionLoadTimersRef.current[rowId];
			}, 900);
		}

		setExpandedRows((current) => {
			const next = new Set(current);
			if (next.has(rowId)) {
				next.delete(rowId);
			} else {
				next.add(rowId);
			}
			return next;
		});
	};

	return (
		<GuestSessionGuard>
			<main className={styles.page}>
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
								<Lock className={styles.smallIcon} aria-hidden="true" strokeWidth={2.2} />
								<SignOffLink className={styles.utilityAction} />
							</div>
							<span className={styles.sep} aria-hidden="true" />

							<button type="button" className={styles.utilityAction}>
								<span className={styles.userBubble} aria-hidden="true" />
								<span>Welcome</span>
								<span className={styles.chev} aria-hidden="true" />
							</button>
						</div>
					</div>
					<div className={styles.goldLine} />
				</header>

				<nav className={styles.mainNavWrap} aria-label="Primary navigation">
					<div className={`${styles.shell} ${styles.mainNav}`}>
						{[
							"Accounts",
							"Brokerage",
							"Transfer & Pay",
							"Plan & Learn",
							"Security & Support",
						].map((item) => (
							<div className={styles.navItem} key={item}>
								<button type="button" className={styles.navBtn}>
									{item}
									<span className={styles.navChev} aria-hidden="true" />
								</button>
							</div>
						))}
					</div>
				</nav>

				<section className={styles.breadcrumb}>
					<div className={`${styles.shell} ${styles.breadRow}`}>
						<div className={styles.leftCrumb}>
							<span className={styles.home} aria-hidden="true" />
							<a href="#/accounts/home/accountsummary">Account Summary</a>
						</div>

						<button type="button" className={styles.switchBtn}>
							Switch Account
							<span className={styles.navChev} aria-hidden="true" />
						</button>

						<button type="button" className={styles.printBtn}>
							<span className={styles.printIcon} aria-hidden="true" />
							Print
						</button>
					</div>
				</section>

				<section className={styles.detailContainer}>
					<div className={styles.primaryTabs}>
						{primaryTabs.map((tab) => (
							<button
								key={tab}
								type="button"
								className={`${styles.primaryTab} ${activePrimaryTab === tab ? styles.primaryTabActive : ""}`}
								onClick={() => setActivePrimaryTab(tab)}
							>
								{tab}
							</button>
						))}
					</div>

					{activePrimaryTab === "Activity" ? (
						<>
							<div className={styles.tabsBar}>
								<button type="button" className={styles.searchTab}>
									<span className={styles.searchLoupe} aria-hidden="true" />
									Search
								</button>

								<div className={styles.activityTabs}>
									{activityTabs.map((tab) => (
										<button
											key={tab}
											type="button"
											className={`${styles.activityTab} ${activeActivityTab === tab ? styles.activityTabActive : ""}`}
											onClick={() => setActiveActivityTab(tab)}
										>
											{tab}
										</button>
									))}
								</div>
							</div>

							<div className={styles.linksRow}>
								<div className={styles.linkGroup}>
									<a href="#">Download Account Activity</a>
									<span>|</span>
									<a href="#">Track Claims</a>
								</div>

								<label className={styles.checkboxWrap}>
									<span className={styles.checkboxBox} aria-hidden="true" />
									Show ending daily balance
								</label>
							</div>

							<div className={styles.pagerRow}>
								<span className={styles.disabled}>First</span>
								<span className={styles.disabled}>Previous</span>
								<a href="#">Next</a>
							</div>

							<div className={styles.transactions}>
								<table className={styles.txTable}>
									<thead>
										<tr>
											<th className={styles.expandHeader} />
											<th>Date</th>
											<th>Description</th>
											<th className={styles.alignRight}>Deposits/Credits</th>
											<th className={styles.alignRight}>Withdrawals/Debits</th>
										</tr>
									</thead>

									<tbody>
										<tr className={styles.sectionRow}>
											<th colSpan={5}>Pending Transactions</th>
										</tr>
										<tr className={styles.emptyRow}>
											<td colSpan={5}>No pending transactions to view.</td>
										</tr>

										<tr className={styles.sectionRow}>
											<th colSpan={5}>Posted Transactions</th>
										</tr>

										{visibleTransactions.length ? (
											visibleTransactions.map((tx) => {
												const isOpen = expandedRows.has(tx.id);
												const isLoading = loadingRows.has(tx.id);

												return (
													<Fragment key={tx.id}>
														<tr className={styles.dataRow}>
															<td>
																<button
																	type="button"
																	className={styles.expandButton}
																	aria-expanded={isOpen}
																	aria-label={`${isOpen ? "Collapse" : "Expand"} transaction ${tx.date}`}
																	onClick={() => toggleAccordionRow(tx.id)}
																>
																	{isOpen ? "−" : "+"}
																</button>
															</td>
															<td>{tx.date}</td>
															<td>
																{tx.description}
																{tx.id === "t7" ? <a href="#" className={styles.inlineLink}>View Details</a> : null}
																{tx.id === "t5" ? <a href="#" className={styles.inlineLink}>View receipt</a> : null}
															</td>
															<td className={styles.alignRight}>{tx.deposits}</td>
															<td className={styles.alignRight}>{tx.withdrawals}</td>
														</tr>

														{isOpen ? (
															<tr className={styles.accordionRow}>
																<td colSpan={5}>
																		{isLoading ? (
																			<div className={styles.accordionLoading}>
																				<span className={styles.loadingSpinner} aria-hidden="true" />
																				<span className={styles.loadingText}>Loading transaction details...</span>
																			</div>
																		) : tx.detail ? (
																		<div className={styles.accordionCard}>
																			<h4>Transaction Details</h4>
																		
																			<p>
																				<span>Account Number:</span> {tx.detail.account_number}
																			</p>
																			<p>
																				<span>Current Balance:</span> ${tx.detail.current_balance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
																			</p>
																			<p>
																				<span>Transaction Amount:</span> ${tx.detail.amount.toFixed(2)}
																			</p>
																			<p>
																				<span>Type:</span> {tx.detail.transactionType === "credit" ? "Deposit/Credit" : "Withdrawal/Debit"}
																			</p>
																			<div className={styles.detailLinks}>
																				<a href="#">Dispute this transaction</a>
																				<span>|</span>
																				<a href="#">Track claims</a>
																			</div>
																		</div>
																	) : (
																		<div className={styles.accordionCardCompact}>Transaction details are available for this entry.</div>
																	)}
																</td>
															</tr>
														) : null}
													</Fragment>
												);
											})
										) : (
											<tr className={styles.emptyRow}>
												<td colSpan={5}>No posted transactions to view.</td>
											</tr>
										)}

										<tr className={styles.totalRow}>
											<th colSpan={3}>Totals</th>
											<td className={styles.alignRight}>{totals.deposits}</td>
											<td className={styles.alignRight}>{totals.withdrawals}</td>
										</tr>
									</tbody>
								</table>
							</div>

							<div className={styles.bottomPager}>
								<div className={styles.pagerRow}>
									<span className={styles.disabled}>First</span>
									<span className={styles.disabled}>Previous</span>
									<a href="#">Next</a>
									<a href="#" className={styles.backToTop}>Back to top</a>
								</div>
								<p className={styles.itemsCount}>300 items displayed at a time.</p>
							</div>

							<section className={styles.disclosureBlock}>
								<h3>Account Disclosures</h3>
								<p>Deposit products offered by Wells Fargo Bank, N.A. Member FDIC.</p>
								<p>Equal Housing Lender</p>
							</section>
						</>
					) : (
						<section className={styles.interestPanel}>
							<h3>Interest</h3>
							<p>Interest activity for this account will appear here.</p>
						</section>
					)}
				</section>

				{sessionPromptOpen ? (
					<div className={styles.sessionTimeoutOverlay} role="presentation">
						<section className={styles.sessionTimeoutModal} role="dialog" aria-modal="true" aria-labelledby="session-timeout-title">
							<h3 id="session-timeout-title" className={styles.sessionTimeoutTitle}>Do you want to continue your session?</h3>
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
