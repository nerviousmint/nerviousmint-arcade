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
