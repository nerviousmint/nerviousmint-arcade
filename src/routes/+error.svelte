<script>
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Something went wrong · Rui's Arcade</title>
</svelte:head>

<main class="error-page">
	<p class="eyebrow">ARCADE</p>
	<h1>{page.status === 404 ? 'Game not found' : page.status === 503 ? 'Game service unavailable' : 'Something went wrong'}</h1>
	<p>{page.error?.message || 'Please try again or return to the Battleship lobby.'}</p>
	<a class="primary-button" href="/games/battleship">Back to Battleship lobby</a>
</main>

<style>
	.error-page {
		max-width: 52ch;
		min-height: 65vh;
		justify-content: center;
		gap: var(--space-2);
	}

	.error-page h1,
	.error-page p {
		margin: 0;
	}

	.error-page :global(.primary-button) {
		align-self: flex-start;
		margin-top: var(--space-3);
	}
</style>
