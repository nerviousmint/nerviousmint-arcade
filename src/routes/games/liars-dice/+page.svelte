<script>
	let { data, form } = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Liar's Dice Lobby · Rui's Arcade</title>
</svelte:head>

<main class="lobby-page">
	<div class="lobby-heading">
		<div>
			<p class="eyebrow">LIVE GAME NIGHT</p>
			<h1>Liar's Dice Lobby</h1>
			<p>Create a room and share the link so friends can join.</p>
		</div>
		{#if data.loggedIn}
			<form method="POST" action="?/create" onsubmit={() => (submitting = true)}>
				<button class="primary-button" type="submit" disabled={submitting}>
					{submitting ? 'Creating…' : 'Create room'}
				</button>
			</form>
		{/if}
	</div>

	{#if !data.loggedIn}
		<section class="lobby-notice">
			<h2>Sign in to play</h2>
			<p>Log in to create a room and invite other players.</p>
			<div class="lobby-actions">
				<a class="primary-button" href="/login">Log in</a>
				<a class="secondary-button" href="/register">Create an account</a>
			</div>
		</section>
	{:else}
		{#if form?.error}
			<p class="form-error" role="alert">{form.error}</p>
		{/if}

		<section class="lobby-section">
			<h2>How to start</h2>
			<p>Create a room, then copy the link on the next page and send it to your friends.</p>
		</section>
	{/if}
</main>

<style>
	.lobby-page {
		max-width: 72ch;
		min-height: 65vh;
	}

	.lobby-heading,
	.lobby-actions {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
	}

	.lobby-heading {
		margin-bottom: var(--space-4);
	}

	.lobby-heading h1,
	.lobby-notice h2,
	.lobby-section h2 {
		margin: 0;
	}

	.lobby-heading p {
		margin: var(--space-2) 0 0;
	}

	.lobby-section,
	.lobby-notice {
		margin: var(--space-4) 0;
		border: 1px solid var(--color-border);
		border-radius: 10px;
		padding: var(--space-4);
		background: var(--color-nav);
	}

	.lobby-notice {
		max-width: 42ch;
		margin: 3rem auto;
	}

	.lobby-actions {
		justify-content: flex-start;
		flex-wrap: wrap;
		margin-top: var(--space-3);
	}

	@media (max-width: 480px) {
		.lobby-page {
			padding-bottom: 5rem;
		}

		.lobby-heading {
			align-items: flex-start;
			flex-direction: column;
		}
	}
</style>
