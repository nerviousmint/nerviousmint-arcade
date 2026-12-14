<script>
	import { page } from '$app/state';
	let { form } = $props();
	let isSubmitting = $state(false);
	let email = $state('');

	$effect(() => {
		if (form?.email) email = form.email;
	});
</script>

<svelte:head>
	<title>Create an account · Rui's Arcade</title>
</svelte:head>

<main class="auth-page">
	<section class="auth-card">
		<p class="eyebrow">ARCADE ACCOUNT</p>
		<h1>Create an account</h1>
		<p>Sign up to play Battleship with a friend.</p>

		{#if page.url.searchParams.get('github') === 'no-account'}
			<p class="form-error" role="status">
				No arcade account uses your GitHub email yet. Sign up with that email first, then you can log in with GitHub.
			</p>
		{/if}
		{#if form?.error}
			<p class="form-error" role="alert">{form.error}</p>
		{/if}

		<form method="POST" onsubmit={() => (isSubmitting = true)}>
			<label for="email">Email</label>
			<input id="email" name="email" type="email" autocomplete="email" required bind:value={email} />

			<label for="password">Password</label>
			<input id="password" name="password" type="password" autocomplete="new-password" minlength="8" required />
			<p class="field-hint">At least 8 characters</p>

			<button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Creating account…' : 'Create account'}</button>
		</form>

		<p class="auth-switch">Already have an account? <a href="/login">Log in</a></p>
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

	.auth-card label {
		font-weight: 700;
	}

	.auth-card input {
		width: 100%;
		min-height: 2.75rem;
		border: 1px solid var(--color-border);
		border-radius: 6px;
		padding: 0.5rem 0.75rem;
		color: var(--color-text);
		background: white;
		font: inherit;
	}

	.auth-card input:focus-visible,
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

	.field-hint,
	.auth-switch {
		font-size: 0.9rem;
	}

	.auth-switch {
		margin: var(--space-4) 0 0;
	}

	.auth-switch a {
		color: var(--color-button);
		font-weight: 700;
	}
</style>
