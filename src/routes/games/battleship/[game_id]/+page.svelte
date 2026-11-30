<script>
	import { invalidate } from '$app/navigation';
	import { isGameComplete } from '@irensuzy/arcade-core';
	import BattleshipBoard from '#lib/components/BattleshipBoard.svelte';

	let { data, form } = $props();
	const isParticipant = $derived(Boolean(data.user && data.game.ownBoard));
	const isWinner = $derived(isParticipant && data.game.winner === data.user.id);
	const isWaiting = $derived(isParticipant && (
		data.game.status === 'waiting' ||
		(data.game.status === 'playing' && data.game.turn !== data.user.id)
	));

	$effect(() => {
		if (!isWaiting) return;

		const gameData = `arcade:game:${data.game.id}`;
		let refreshing = false;
		const timer = setInterval(async () => {
			if (refreshing) return;

			refreshing = true;
			try {
				await invalidate(gameData);
			} finally {
				refreshing = false;
			}
		}, 3_000);

		return () => clearInterval(timer);
	});
</script>

<svelte:head>
	<title>Battleship Game · Rui's Arcade</title>
</svelte:head>

<main class="game-room">
	<a class="back-link" href="/games/battleship">← Back to lobby</a>
	<p class="eyebrow">BATTLESHIP</p>
	<h1>Game room</h1>

	{#if form?.error}
		<p class="form-error" role="alert">{form.error}</p>
	{/if}
	{#if form?.shotResult}
		<p class="form-success" role="status">{form.shotResult === 'hit' ? 'Hit!' : 'Miss.'} The board is up to date.</p>
	{/if}

	{#if data.game.status === 'waiting'}
		<section class="game-message">
			<h2>Waiting for another player</h2>
			<p>Share this page with a friend. The game will begin when they join.</p>
		</section>
	{:else if data.game.status === 'finished'}
		<section class="game-message" aria-live="polite">
			{#if isParticipant}
				<h2>{isWinner ? 'You won!' : 'Your fleet was sunk'}</h2>
			{:else}
				<h2>Game over</h2>
			{/if}
			<p>This game is finished and can no longer accept shots.</p>
		</section>
	{:else if isParticipant}
		<section class="turn-message" aria-live="polite">
			{#if data.game.turn === data.user.id}
				<p>Your turn. Choose a square on the opponent's board.</p>
			{:else}
				<p>Waiting for your opponent.</p>
			{/if}
		</section>
	{/if}

	{#if isParticipant}
		<div class="board-pair">
			<BattleshipBoard title="My fleet" board={data.game.ownBoard} mode="own" canShoot={false} sunkShips={data.game.ownSunkShips} />
			<BattleshipBoard
				title="Shots at opponent"
				board={data.game.opponentBoard}
				mode="target"
				canShoot={data.game.status === 'playing' && data.game.turn === data.user.id}
			/>
		</div>
		{#if data.game.status === 'finished' && isGameComplete(data.game.ownBoard)}
			<p class="fleet-status">Your fleet has been completely sunk.</p>
		{/if}
	{:else if data.game.status === 'finished'}
		<div class="board-pair">
			<BattleshipBoard title="Player 1" board={data.game.board1} mode="public" canShoot={false} />
			<BattleshipBoard title="Player 2" board={data.game.board2} mode="public" canShoot={false} />
		</div>
	{/if}
</main>

<style>
	.game-room {
		max-width: 76ch;
		min-height: 65vh;
	}

	.back-link {
		align-self: flex-start;
		margin-bottom: var(--space-3);
		color: var(--color-button);
		font-weight: 700;
	}

	.game-room h1 {
		margin-top: 0;
	}

	.game-message,
	.turn-message {
		margin: var(--space-3) 0 var(--space-4);
		border-radius: 8px;
		padding: var(--space-3);
		background: var(--color-nav);
	}

	.game-message h2,
	.game-message p,
	.turn-message p {
		margin: 0;
	}

	.game-message p {
		margin-top: var(--space-2);
	}

	.turn-message {
		border-left: 4px solid var(--color-accent);
	}

	.board-pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-4);
	}

	.fleet-status {
		margin-top: var(--space-3);
		font-weight: 700;
	}

	@media (max-width: 620px) {
		.board-pair {
			grid-template-columns: 1fr;
		}
	}
</style>
