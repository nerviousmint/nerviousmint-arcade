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
