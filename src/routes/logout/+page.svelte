<script>
	let { form } = $props();
	let isSubmitting = $state(false);
</script>

<svelte:head>
	<title>Log out · Rui's Arcade</title>
</svelte:head>

<main class="auth-page">
	<section class="auth-card">
		<h1>Log out</h1>
		{#if form?.error}
			<p class="form-error" role="alert">{form.error}</p>
		{/if}
		<form method="POST" onsubmit={() => (isSubmitting = true)}>
			<button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Logging out…' : 'Try again'}</button>
		</form>
	</section>
</main>

<style>
	.auth-page {
		max-width: 65ch;
		min-height: 65vh;
		justify-content: center;
	}

	.auth-card {
		background: var(--color-nav);
		border: 1px solid var(--color-border);
		border-radius: 12px;
		padding: clamp(1.5rem, 5vw, 2.5rem);
		box-shadow: 0 12px 32px rgb(43 35 29 / 8%);
	}

	.auth-card h1 {
		margin: 0 0 var(--space-2);
	}

	.auth-card > p {
		margin-top: 0;
	}

	.auth-card form {
		display: grid;
		gap: var(--space-2);
		margin-top: var(--space-4);
	}

	.auth-card button:focus-visible {
		outline: 3px solid var(--color-accent);
		outline-offset: 2px;
	}

	.auth-card button {
		min-height: 2.75rem;
		border: 0;
		border-radius: 6px;
		padding: 0.5rem 1rem;
		background: var(--color-button);
		color: white;
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	.auth-card button:disabled {
		cursor: wait;
		opacity: 0.7;
	}
</style>
