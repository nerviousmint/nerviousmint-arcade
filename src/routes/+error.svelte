<script>
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Something went wrong · Rui's Arcade</title>
</svelte:head>

<main class="error-page">
	<h1>Something went wrong</h1>
	<p>{page.error?.message || 'Please try again.'}</p>
	<a class="primary-button" href="/">Home</a>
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
