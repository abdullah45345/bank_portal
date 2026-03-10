"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import MessageModal from "@/components/MessageModal";

import styles from "./login.module.css";

export default function LoginPage() {
	const router = useRouter();
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [saveUsername, setSaveUsername] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [modalMessage, setModalMessage] = useState("");

	const canSubmit = Boolean(username.trim() && password.trim()) && !isSubmitting;

	async function handleSignIn() {
		if (!canSubmit) {
			return;
		}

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

			if (saveUsername) {
				localStorage.setItem("wf_saved_username", username);
			} else {
				localStorage.removeItem("wf_saved_username");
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
		<main className={styles.page}>
			<header className={styles.header}>
				<div className={styles.headerRow}>
					<h1 className={styles.wordmark}>
              <img className={styles.wordmarkLogo} src={"/logo.png"} alt="Wells Fargo" />
            </h1>

					<div className={styles.utility}>
						<Link href="/oamo/identity/enrollment" className={`${styles.utilityLink} ${styles.enrollLink}`}>
							<span className={styles.lockIcon} aria-hidden="true" />
							<span>Enroll</span>
						</Link>
						<a href="#">Customer Service</a>
						<a href="#">ATMs/Locations</a>
							<a href="#">Espanol</a>
						<button type="button" className={styles.searchPill} aria-label="Search">
							<span>Search</span>
							<span className={styles.searchPillIcon} aria-hidden="true" />
						</button>
					</div>
				</div>
				<div className={styles.goldLine} />
			</header>

			<section className={styles.centerWrap}>
				<div className={styles.panel}>
					<h2 className={styles.title}>Good evening</h2>

					<label className={styles.field}>
						<input
							type="text"
							value={username}
							onChange={(event) => setUsername(event.target.value)}
							aria-label="Username"
						/>
						{username ? (
							<button type="button" className={styles.clearBtn} onClick={() => setUsername("")} aria-label="Clear username">
								X
							</button>
						) : null}
					</label>

					<label className={styles.field}>
						<div className={styles.passwordRow}>
							<input
								type={showPassword ? "text" : "password"}
								value={password}
								onChange={(event) => setPassword(event.target.value)}
								aria-label="Password"
							/>
							<button type="button" className={styles.showBtn} onClick={() => setShowPassword((current) => !current)}>
								{showPassword ? "Hide" : "Show"}
							</button>
						</div>
					</label>

					<label className={styles.checkboxRow}>
						<input
							type="checkbox"
							className={styles.checkbox}
							checked={saveUsername}
							onChange={(event) => setSaveUsername(event.target.checked)}
						/>
						<span>Save username</span>
					</label>

					<p className={styles.helpText}>
						To help keep your account secure, save your username only on devices that aren&apos;t used by other people.
					</p>

					<button
						type="button"
						className={`${styles.signOnBtn} ${canSubmit ? styles.signOnBtnEnabled : ""}`}
						disabled={!canSubmit}
						onClick={handleSignIn}
					>
						{isSubmitting ? "Signing In..." : "Sign on"}
					</button>

					<p className={styles.orText}>or</p>
				</div>
			</section>

			<MessageModal open={Boolean(modalMessage)} message={modalMessage} onClose={handleCloseModal} />
		</main>
	);
}
