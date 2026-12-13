<script lang="ts">
	import { page } from '$app/stores';
</script>

<svelte:head>
	<title>{$page.status} · TJ VanSlooten</title>
</svelte:head>

<main>
	<p class="status">{$page.status}</p>
	<h1>{$page.status === 404 ? "This page isn't here." : 'Something went wrong.'}</h1>
	<a href="/">Back to tjv.sx</a>
</main>

<style>
	main {
		min-height: 100vh;
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 2.5rem 1.25rem;
	}

	.status {
		margin: 0;
		color: var(--muted);
		font-size: 0.92rem;
		letter-spacing: 0.04em;
	}

	h1 {
		margin: 0.4rem 0 1.25rem;
		font-family: var(--serif);
		font-weight: 500;
		font-size: 2rem;
		letter-spacing: -0.02em;
	}

	a {
		color: var(--accent-ink);
		text-decoration: none;
	}

	a:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	a:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 3px;
		border-radius: 0.2rem;
	}
</style>
