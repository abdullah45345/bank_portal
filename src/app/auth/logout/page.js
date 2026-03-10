import styles from "../secureLogout/secureLogout.module.css";

export default function SecureLogoutPage() {
	return (
		<main className={styles.slPage}>
			<header className={styles.slHeader}>
				<div className={`${styles.slShell} ${styles.slHeaderRow}`}>
					<h1 className={styles.slBrand}>WELLS FARGO</h1>
					<nav className={styles.slLinks} aria-label="Top actions">
						<a href="#">Sign On</a>
						<a href="#">Customer Service</a>
					</nav>
				</div>
				<div className={styles.slGoldLine} />
			</header>

			<section className={`${styles.slShell} ${styles.slContent}`}>
				<h2 className={styles.slTitle}>Thanks for visiting</h2>
				<p className={styles.slSubtitle}>You&apos;ve securely signed off.</p>

				<article className={`${styles.slPromo} ${styles.slPromoImageWrap}`} aria-label="Mobile app promotion">
					<img className={styles.slPromoImage} src="/bakbackground.png" alt="Wells Fargo app logout screen" />
				</article>

				<p className={styles.slNote}>Screen images simulated. Ratings as of 03/04/24.</p>
			</section>
		</main>
	);
}
