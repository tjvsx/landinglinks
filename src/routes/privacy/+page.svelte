<script lang="ts">
	import { privacy } from '$lib/links';
</script>

<svelte:head>
	<title>Privacy Policy · TJ VanSlooten</title>
	<meta
		name="description"
		content="Privacy policy for tjv.sx and TJ VanSlooten's personal LinkedIn, X, YouTube, and Instagram publishing apps."
	/>
</svelte:head>

<main>
	<p class="back"><a href="/">Back to tjv.sx</a></p>

	<header>
		<h1>Privacy Policy</h1>
		<p class="date">Effective {privacy.effectiveDate}</p>
	</header>

	<section>
		<h2>A personal site</h2>
		<p>
			tjv.sx and its connected social media publishing integrations, including LinkedIn, X, YouTube,
			and Instagram API apps, are personal tools operated solely by TJ VanSlooten to manage and
			publish content to his own accounts.
		</p>
		<p>This policy covers the website and those apps.</p>
	</section>

	<section>
		<h2>Visitors</h2>
		<p>tjv.sx does not collect, sell, rent, or share personal information from visitors.</p>
		<p>
			The site does not ask you to create an account or to give your name, email address, or any
			other personal details. It does not use advertising, analytics trackers, or tracking cookies.
			There is no visitor profile.
		</p>
		<p>
			The host that delivers tjv.sx may keep ordinary connection logs, such as IP address, browser
			type, and the page requested, in order to operate and protect the site. TJ VanSlooten does not
			use those logs to identify visitors or for advertising, and he does not sell, rent, or share
			them.
		</p>
	</section>

	<section>
		<h2>Publishing to his own accounts</h2>
		<p>
			Separate from this public website, TJ VanSlooten uses personal apps connected to LinkedIn, X,
			YouTube, and Instagram so he can publish and manage content on his own accounts.
		</p>
		<p>
			Those connections use OAuth. Credentials and access tokens are used strictly for TJ
			VanSlooten's own authorized accounts. They are stored securely and are never sold, rented, or
			shared with third parties. They are not used to access, read, or post to anyone else's
			account. Nothing a visitor does on tjv.sx is sent to those platforms through these tools.
		</p>
	</section>

	<section>
		<h2>Deletion and contact</h2>
		<p>
			Nothing you do while visiting tjv.sx creates an account or a profile that needs to be deleted.
		</p>
		<p>
			To ask a question about this policy, or to request deletion of OAuth credentials, tokens, or
			any other data held for these personal publishing tools, contact TJ VanSlooten on X at
			<a href={privacy.contactHref} target="_blank" rel="noopener noreferrer"
				>{privacy.contactLabel}</a
			>. Please do not include passwords or access tokens in that message.
		</p>
		<p>He will delete the relevant credentials or data once the request is confirmed.</p>
	</section>

	<section>
		<h2>Changes</h2>
		<p>
			If this policy changes, the new version will be posted on this page with a new effective date.
		</p>
	</section>
</main>

<style>
	main {
		width: 100%;
		max-width: 40rem;
		margin: 0 auto;
		padding: max(2.5rem, env(safe-area-inset-top)) 1.35rem max(4rem, env(safe-area-inset-bottom));
	}

	.back {
		margin: 0 0 2.25rem;
	}

	.back a {
		color: var(--accent-ink);
		text-decoration: none;
		font-size: 0.98rem;
		border-radius: 0.3rem;
	}

	.back a:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	header {
		margin-bottom: 0.25rem;
	}

	h1 {
		margin: 0;
		font-family: var(--serif);
		font-weight: 500;
		font-size: clamp(2.1rem, 5vw, 2.6rem);
		letter-spacing: -0.025em;
		line-height: 1.12;
	}

	.date {
		margin: 0.55rem 0 0;
		color: var(--muted);
		font-size: 0.98rem;
	}

	h2 {
		margin: 2.15rem 0 0.55rem;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: 0.01em;
		line-height: 1.3;
	}

	section p {
		margin: 0 0 0.85rem;
		color: var(--body);
		font-size: 1.075rem;
		line-height: 1.7;
	}

	section a {
		color: var(--accent-ink);
		text-underline-offset: 0.18em;
	}

	section a:hover {
		color: var(--accent);
	}

	a:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 3px;
		border-radius: 0.2rem;
	}

	@media (min-width: 40rem) {
		main {
			padding-top: 3.25rem;
		}
	}
</style>
