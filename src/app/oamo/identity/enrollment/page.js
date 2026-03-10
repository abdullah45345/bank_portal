"use client";

import Link from "next/link";
import { useState } from "react";

import styles from "./enrollment.module.css";

export default function EnrollmentPage() {
	const [ssn, setSsn] = useState("");
	const [showSsn, setShowSsn] = useState(false);
	const [dateOfBirth, setDateOfBirth] = useState("");
	const [noSsn, setNoSsn] = useState(false);

	return (
		<main className={styles.page}>
			<header className={styles.header}>
				<div className={styles.headerRow}>
					<h1 className={styles.brand}>WELLS FARGO</h1>
				</div>
				<div className={styles.goldLine} />
			</header>

			<section className={styles.content}>
				<div className={styles.panel}>
					<div className={styles.localeRow}>
						<span className={styles.localeIcon} aria-hidden="true" />
						<span>Espanol</span>
					</div>

					<h2 className={styles.title}>Let&apos;s set up your online access</h2>
					<p className={styles.subtitle}>First, we need some information from you.</p>

					<div className={styles.fieldWrap}>
						<div className={styles.fieldRow}>
							<input
								className={styles.input}
								type={showSsn ? "text" : "password"}
								value={ssn}
								onChange={(event) => setSsn(event.target.value)}
								placeholder="SSN or ITIN"
								aria-label="SSN or ITIN"
							/>
							<button type="button" className={styles.showBtn} onClick={() => setShowSsn((current) => !current)}>
								{showSsn ? "Hide" : "Show"}
							</button>
						</div>

						<a href="#" className={styles.helperLink}>
							Why do we ask for this?
						</a>
					</div>

					<label className={styles.checkboxRow}>
						<input
							type="checkbox"
							className={styles.checkbox}
							checked={noSsn}
							onChange={(event) => setNoSsn(event.target.checked)}
						/>
						<span>I don&apos;t have an SSN or ITIN</span>
					</label>

					<div className={styles.dobWrap}>
						<input
							className={styles.input}
							type="text"
							value={dateOfBirth}
							onChange={(event) => setDateOfBirth(event.target.value)}
							placeholder="Date of Birth"
							aria-label="Date of Birth"
						/>
					</div>

					<p className={styles.signOnRow}>
						Already enrolled? <Link href="/auth/login">Sign On Now</Link>
					</p>

					<div className={styles.actions}>
						<button type="button" className={styles.cancelBtn}>
							Cancel
						</button>
						<button type="button" className={styles.continueBtn} disabled>
							Continue
						</button>
					</div>
				</div>
			</section>

			<footer className={styles.footer}>
				<div className={styles.footerInner}>
					<div className={styles.footerLinks}>
						<span>Privacy, Cookies, Security &amp; Legal</span>
						<span className={styles.divider}>|</span>
						<span>Notice of Data Collection</span>
						<span className={styles.divider}>|</span>
						<span>Do not sell or share my personal information</span>
					</div>
					<p className={styles.copyright}>1999 - 2026 Wells Fargo. All rights reserved. NMLSR ID 399801</p>
				</div>
			</footer>
		</main>
	);
}
