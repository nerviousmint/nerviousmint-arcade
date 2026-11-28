<script>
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
