<script>
	let { data, form } = $props();
	let submittingAction = $state('');
</script>

<svelte:head>
	<title>Battleship Lobby · Rui's Arcade</title>
</svelte:head>

<main class="lobby-page">
	<div class="lobby-heading">
		<div>
			<p class="eyebrow">TWO PLAYER GAME</p>
			<h1>Battleship Lobby</h1>
			<p>Challenge another player and take turns finding their fleet.</p>
		</div>
		{#if data.loggedIn}
			<form method="POST" action="?/create" onsubmit={() => (submittingAction = 'create')}>
				<button class="primary-button" type="submit" disabled={submittingAction === 'create'}>
					{submittingAction === 'create' ? 'Creating…' : 'Create a game'}
				</button>
			</form>
		{/if}
	</div>

	{#if !data.loggedIn}
		<section class="lobby-notice">
			<h2>Sign in to play</h2>
			<p>Create an account or log in to create a game and join another player.</p>
			<div class="lobby-actions">
				<a class="primary-button" href="/login">Log in</a>
				<a class="secondary-button" href="/register">Create an account</a>
			</div>
		</section>
	{:else}
		{#if form?.error}
			<p class="form-error" role="alert">{form.error}</p>
		{/if}
		{#if data.error}
			<p class="form-error" role="alert">{data.error}</p>
		{/if}

		<section class="lobby-section">
			<div class="section-heading">
				<div>
					<h2>Waiting for a player</h2>
					<p>Join an open game to become the second player.</p>
				</div>
				<span class="game-count">{data.waiting.length}</span>
			</div>
			{#if data.waiting.length}
				<div class="game-list">
					{#each data.waiting as game (game.id)}
						<article class="game-card">
							<div>
							<p class="game-status">OPEN GAME</p>
							<h3>{game.players[0]?.email || 'Arcade player'}</h3>
						</div>
							<form method="POST" action="?/join" onsubmit={() => (submittingAction = game.id)}>
								<input type="hidden" name="gameId" value={game.id} />
								<button class="secondary-button" type="submit" disabled={submittingAction === game.id}>
									{submittingAction === game.id ? 'Joining…' : 'Join game'}
								</button>
							</form>
						</article>
					{/each}
				</div>
			{:else}
				<p class="empty-state">No open games right now. Create one and invite a friend.</p>
			{/if}
		</section>

		<section class="lobby-section">
			<div class="section-heading">
				<div>
					<h2>My games</h2>
					<p>Games you created or joined.</p>
				</div>
				<span class="game-count">{data.mine.length}</span>
			</div>
			{#if data.mine.length}
				<div class="game-list">
					{#each data.mine as game (game.id)}
						<article class="game-card">
							<div>
								<p class="game-status">{game.status === 'waiting' ? 'WAITING' : game.status.toUpperCase()}</p>
								<h3>{game.players[0]?.email || 'Arcade player'}{game.players[1] ? ` vs ${game.players[1].email}` : ''}</h3>
							</div>
							<a class="secondary-button" href={`/games/battleship/${game.id}`}>Open game</a>
						</article>
					{/each}
				</div>
			{:else}
				<p class="empty-state">Your games will appear here. Create a game to get started.</p>
			{/if}
		</section>
	{/if}
</main>

<style>
	.lobby-page {
		max-width: 72ch;
		min-height: 65vh;
	}

	.lobby-heading,
	.section-heading,
	.game-card,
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
	.section-heading h2,
	.game-card h3,
	.lobby-notice h2 {
		margin: 0;
	}

	.lobby-heading p,
	.section-heading p {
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

	.game-count {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		background: var(--color-bg);
		color: var(--color-text);
		font-weight: 700;
	}

	.game-list {
		display: grid;
		gap: var(--space-2);
		margin-top: var(--space-3);
	}

	.game-card {
		margin: 0;
		border: 1px solid var(--color-border);
		border-radius: 8px;
		padding: var(--space-3);
		background: white;
	}

	.game-status {
		margin: 0 0 var(--space-1);
		color: var(--color-accent);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.1em;
	}

	.empty-state {
		margin: var(--space-3) 0 0;
		border-radius: 8px;
		padding: var(--space-3);
		background: var(--color-bg);
	}

	@media (max-width: 480px) {
		.lobby-heading,
		.game-card {
			align-items: flex-start;
			flex-direction: column;
		}
	}
</style>
