<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';
	import { links, profile } from '$lib/links';

	const description = 'Entrepreneur & builder in Grand Rapids, MI.';
	const sentences = profile.bio
		.split('. ')
		.map((part, index, all) => (index < all.length - 1 ? `${part}.` : part));
</script>

<svelte:head>
	<title>{profile.name}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={profile.name} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="profile" />
	<meta property="og:url" content="https://tjv.sx/" />
	<meta property="og:image" content="https://tjv.sx/avatar.jpg" />
	<meta name="twitter:card" content="summary" />
</svelte:head>

<main>
	<div class="column">
		<header>
			<img src={profile.avatar} alt={profile.avatarAlt} width="108" height="108" />
			<h1>{profile.name}</h1>
			<p>
				{#each sentences as sentence}
					<span>{sentence}</span>
				{/each}
			</p>
		</header>

		<nav aria-label="Links">
			<ul>
				{#each links as link (link.href)}
					<li>
						<a href={link.href} target="_blank" rel="me noopener noreferrer">
							<span class="icon"><Icon name={link.label} /></span>
							<span class="label">{link.label}</span>
							{#if link.handle}
								<span class="handle">{link.handle}</span>
							{/if}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<footer>
			<a href="/privacy">Privacy</a>
		</footer>
	</div>
</main>

<style>
	main {
		min-height: 100vh;
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: safe center;
		padding: max(2.75rem, env(safe-area-inset-top)) 1.25rem max(2rem, env(safe-area-inset-bottom));
	}

	.column {
		width: 100%;
		max-width: 26rem;
	}

	header {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		margin-bottom: 1.75rem;
	}

	img {
		width: 6.25rem;
		height: 6.25rem;
		border-radius: 50%;
		object-fit: cover;
		object-position: center 42%;
		border: 1px solid var(--line);
		background: #fff;
	}

	h1 {
		margin: 1.15rem 0 0;
		font-family: var(--serif);
		font-weight: 500;
		font-size: 2rem;
		letter-spacing: -0.02em;
		line-height: 1.15;
	}

	header p {
		margin: 0.7rem 0 0;
		max-width: 34em;
		color: var(--muted);
		font-size: 1.05rem;
		line-height: 1.55;
	}

	header p span {
		display: block;
	}

	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	a {
		color: inherit;
		text-decoration: none;
	}

	nav a {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		min-height: 3.35rem;
		padding: 0.7rem 1rem;
		border: 1px solid var(--line);
		border-radius: 0.8rem;
		background: var(--link-bg);
		transition: border-color 180ms ease, background-color 180ms ease, color 180ms ease;
	}

	.icon {
		display: flex;
		color: var(--muted);
		transition: color 180ms ease;
	}

	.label {
		font-size: 1.02rem;
		font-weight: 500;
		letter-spacing: 0.005em;
	}

	.handle {
		margin-left: auto;
		color: var(--muted);
		font-size: 0.95rem;
		font-weight: 400;
	}

	nav a:hover,
	nav a:focus-visible {
		background: #fffdfb;
		border-color: var(--accent);
	}

	nav a:hover .icon,
	nav a:focus-visible .icon {
		color: var(--accent);
	}

	nav a:focus-visible,
	footer a:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 3px;
	}

	footer {
		display: flex;
		justify-content: center;
		margin-top: 2.25rem;
	}

	footer a {
		color: var(--muted);
		font-size: 0.92rem;
		padding: 0.35rem 0.55rem;
		border-radius: 0.4rem;
		transition: color 180ms ease;
	}

	footer a:hover {
		color: var(--accent-ink);
	}

	@media (min-width: 40rem) {
		img {
			width: 6.75rem;
			height: 6.75rem;
		}

		h1 {
			font-size: 2.15rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		nav a,
		.icon,
		footer a {
			transition: none;
		}
	}
</style>
