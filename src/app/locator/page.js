import styles from "./locator.module.css";

const popularLinks = [
	"Checking Accounts",
	"Credit Cards",
	"Mortgage",
	"Personal Loans",
];

const filterGroups = [
	["Bank Only", "Bank Within a Location", "Open Saturday"],
	["Bank Drive Up", "ATM Drive Up", "24-Hour ATM", "Safe Deposit Boxes"],
	["Make an Appointment", "Notary Service"],
];

export default function LocatorPage() {
	return (
		<div className={styles.page}>
			<header className={styles.topHeader}>
				<div className={styles.headerInner}>
					<h1 className={styles.brand}>WELLS FARGO</h1>
					<nav className={styles.topNav} aria-label="Global navigation">
						<a href="#">Sign On</a>
						<a href="#">Customer Service</a>
						<a href="#">ATMs/Locations</a>
						<a href="#">Espanol</a>
						<button type="button" className={styles.searchButton}>
							<span>Search</span>
							<span aria-hidden="true">&#128269;</span>
						</button>
					</nav>
				</div>
				<div className={styles.goldBar} />
			</header>

			<main className={styles.main}>
				<section className={styles.titleRow}>
					<h2>ATM and Banking Locations</h2>
					<a href="#" className={styles.printLink}>Print</a>
				</section>

				<section className={styles.alertBar} role="alert">
					<span className={styles.alertIcon}>!</span>
					<p>We're sorry. Wells Fargo doesn't have permission to access your location. Please enter a valid address, city &amp; state or Zip code.</p>
				</section>

				<section className={styles.searchFilters}>
					<div className={styles.searchColumn}>
						<h3>Find a Wells Fargo location</h3>
						<input type="text" placeholder="Enter an address, landmark, ZIP code, or city and state" />
						<button type="button">Search</button>
					</div>

					<div className={styles.filtersColumn}>
						<h3>Narrow Your Search</h3>
						<div className={styles.filterGrid}>
							{filterGroups.map((group) => (
								<div key={group[0]} className={styles.filterGroup}>
									{group.map((item) => (
										<label key={item}>
											<input type="checkbox" />
											<span>{item}</span>
										</label>
									))}
								</div>
							))}
						</div>
					</div>
				</section>

				<section className={styles.mapPanel}>
					<div className={styles.mapWrap}>
						<img
							src="/map.png"
							alt="Map of the United States"
						/>
					</div>
					<div className={styles.mapText}>
						<h3>Nationwide ATM and banking locations</h3>
						<p>
							Wells Fargo offers ATMs and banking branches across 36 states and Washington, D.C. If there's a
							Wells Fargo banking location near you, call 1-800-869-3557 for support.
						</p>
					</div>
				</section>

				<section className={styles.linkColumns}>
					<article>
						<h3>Need Assistance?</h3>
						<a href="#">Locator Help</a>
					</article>

					<article>
						<h3>Find a location for a specific Wells Fargo service</h3>
						<a href="#">Mortgage Branch Locations</a>
						<a href="#">Wells Fargo Advisors Locations</a>
					</article>

					<article>
						<h3>Learn more about our popular products and services</h3>
						<div className={styles.popularGrid}>
							{popularLinks.map((item) => (
								<a key={item} href="#">{item}</a>
							))}
						</div>
					</article>
				</section>

				<section className={styles.supportPanel}>
					<h3>Questions about banking, mortgage, and investment services?</h3>
					<p>Call 1-800-869-3557, 24 hours a day - 7 days a week</p>
					<p>
						Small business customers 1-800-225-5935
						<br />
						24 hours a day - 7 days a week
					</p>
				</section>

				<section className={styles.legalPanel}>
					<p>Deposit products offered by Wells Fargo Bank, N.A. Member FDIC.</p>
					<p>Equal Housing Lender</p>
					<p>QSR-0723-01125</p>
				</section>
			</main>

			<footer className={styles.bottomFooter} />
		</div>
	);
}
