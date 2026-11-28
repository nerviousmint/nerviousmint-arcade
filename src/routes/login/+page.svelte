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
		<title>Log in · Rui's Arcade</title>
</svelte:head>

<main class="auth-page">
	<section class="auth-card">
		<p class="eyebrow">WELCOME BACK</p>
		<h1>Log in to Arcade</h1>
		<p>Log in to continue playing.</p>

		{#if page.url.searchParams.get('registered') === '1'}
			<p class="form-success" role="status">Account created. You can log in now.</p>
		{/if}
		{#if form?.error}
			<p class="form-error" role="alert">{form.error}</p>
		{/if}

		<form method="POST" onsubmit={() => (isSubmitting = true)}>
			<label for="email">Email</label>
			<input id="email" name="email" type="email" autocomplete="email" required bind:value={email} />

			<label for="password">Password</label>
			<input id="password" name="password" type="password" autocomplete="current-password" required />

			<button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Logging in…' : 'Log in'}</button>
		</form>

		<p class="auth-switch">New to the arcade? <a href="/register">Create an account</a></p>
	</section>
</main>
