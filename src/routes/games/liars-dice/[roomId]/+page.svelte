<script>
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { connectToRoom } from '#lib/socket.js';

	let { data } = $props();
	let copied = $state(false);
	let connection = $state(null);
	let players = $state([]);
	let state = $state(null);
	let reveal = $state(null);
	let winnerId = $state(null);
	let errorText = $state('');
	let quantity = $state(1);
	let face = $state(2);

	const shareUrl = $derived(page.url.origin + page.url.pathname);
	const myId = $derived(data.user?.id);
	const myTurn = $derived(Boolean(state && state.turn === myId));
	const playing = $derived(state?.phase === 'play');
	const over = $derived(state?.phase === 'over' || Boolean(winnerId));

	function playerLabel(id) {
		if (id === myId) return 'You';
		const value = String(id ?? '');
		return value.length > 8 ? `${value.slice(0, 8)}…` : value || 'Player';
	}

	function diceCount(player) {
		return player.dicecount ?? player.diceCount ?? 0;
	}

	function diceSrc(face) {
		const n = Number(face);
		if (n >= 1 && n <= 6) return `/images/dice/${n}.svg`;
		return '/images/dice/back.svg';
	}

	function handleMessage(msg) {
		const type = msg.type;
		const payload = msg.payload ?? msg;

		if (type === 'error') {
			errorText = payload.message || payload.error || 'Something went wrong.';
			return;
		}
		if (type === 'presence') {
			players = payload.players || [];
			return;
		}
		if (type === 'state') {
			state = payload;
			if (payload.players) players = payload.players;
			if (payload.winner) winnerId = payload.winner;
			return;
		}
		if (type === 'reveal') {
			reveal = payload;
			return;
		}
		if (type === 'game-over' || type === 'gameover') {
			winnerId = payload.winnerId || payload.winner;
		}
	}

	onMount(() => {
		connection = connectToRoom(page.params.roomId, handleMessage);
		return () => connection.close();
	});

	async function copyLink() {
		try {
			await navigator.clipboard.writeText(shareUrl);
			copied = true;
		} catch {
			copied = false;
		}
	}
</script>

<svelte:head>
	<title>Liar's Dice Room · Rui's Arcade</title>
</svelte:head>

<main class="game-room">
	<a class="back-link" href="/games/liars-dice">← Back to lobby</a>
	<p class="eyebrow">LIAR'S DICE</p>
	<h1>Game room</h1>

	{#if errorText}
		<p class="form-error" role="alert">{errorText}</p>
	{/if}

	<section class="share-box">
		<h2>Invite players</h2>
		<p>Copy this link and send it to your friends.</p>
		<div class="share-row">
			<label class="visually-hidden" for="room-link">Room link</label>
			<input id="room-link" type="text" readonly value={shareUrl} />
			<button class="primary-button" type="button" onclick={copyLink}>
				{copied ? 'Copied' : 'Copy'}
			</button>
		</div>
	</section>

	<section class="panel">
		<h2>Players</h2>
		{#if players.length}
			<ul class="player-list">
				{#each players as player (player.id)}
					<li>
						<div class="player-row">
							<span>
								{playerLabel(player.id)}
								{player.connected === false ? '(offline)' : '(online)'}
							</span>
							{#if playing}
								<div class="dice-row" aria-label="{diceCount(player)} dice">
									{#if player.id === myId && state?.dice}
										{#each state.dice as pip, i (i)}
											<img class="die" src={diceSrc(pip)} alt="Die showing {pip}" />
										{/each}
									{:else}
										{#each Array(diceCount(player)) as _, i (i)}
											<img class="die" src="/images/dice/back.svg" alt="" />
										{/each}
									{/if}
								</div>
							{/if}
						</div>
					</li>
				{/each}
			</ul>
		{:else}
			<p>Waiting for players to join…</p>
		{/if}
	</section>

	{#if !playing && !over}
		<button class="primary-button" type="button" onclick={() => connection?.send('start')}>
			Start
		</button>
	{/if}

	{#if playing}
		<section class="panel">
			<h2>Game</h2>
			<p>Turn: {playerLabel(state.turn)}</p>
			{#if state.bid}
				<p>Current bid: {state.bid.quantity} × face {state.bid.face}</p>
			{:else}
				<p>No bid yet.</p>
			{/if}

			{#if myTurn}
				<form
					onsubmit={(event) => {
						event.preventDefault();
						connection?.send('bid', { quantity: Number(quantity), face: Number(face) });
					}}
				>
					<label>
						Quantity
						<input type="number" min="1" bind:value={quantity} />
					</label>
					<label>
						Face
						<input type="number" min="1" max="6" bind:value={face} />
					</label>
					<button class="primary-button" type="submit">Bid</button>
				</form>
				{#if state.bid}
					<button class="secondary-button" type="button" onclick={() => connection?.send('challenge')}>
						Challenge
					</button>
				{/if}
			{:else}
				<p>Waiting for the other player.</p>
			{/if}
		</section>
	{/if}

	{#if reveal}
		<section class="panel">
			<h2>Last reveal</h2>
			<p>Matches: {reveal.matches}. Bid {reveal.bidHolds ? 'held' : 'was a lie'}.</p>
		</section>
	{/if}

	{#if over}
		<p class="form-success" role="status">
			{winnerId === myId ? 'You won!' : `Winner: ${playerLabel(winnerId)}`}
		</p>
	{/if}
</main>

<style>
	.game-room {
		max-width: 72ch;
		min-height: 65vh;
	}

	.back-link {
		align-self: flex-start;
		margin-bottom: var(--space-3);
		color: var(--color-button);
		font-weight: 700;
	}

	.back-link:focus-visible {
		outline: 3px solid var(--color-accent);
		outline-offset: 2px;
	}

	.game-room h1 {
		margin-top: 0;
	}

	.share-box,
	.panel {
		margin: var(--space-3) 0;
		border: 1px solid var(--color-border);
		border-radius: 8px;
		padding: var(--space-3);
		background: var(--color-nav);
	}

	.share-box h2,
	.share-box p,
	.panel h2,
	.panel p {
		margin: 0;
	}

	.share-box p,
	.panel p,
	.panel ul {
		margin-top: var(--space-2);
	}

	.player-list {
		list-style: none;
		padding: 0;
	}

	.player-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		margin-top: var(--space-2);
	}

	.dice-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.die {
		width: 2.25rem;
		height: 2.25rem;
		display: block;
	}

	.share-row,
	form {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
		margin-top: var(--space-3);
		align-items: end;
	}

	.share-row input,
	form input {
		min-height: 2.75rem;
		border: 1px solid var(--color-border);
		border-radius: 6px;
		padding: 0 0.75rem;
		font: inherit;
	}

	.share-row input {
		flex: 1 1 16rem;
	}

	form label {
		display: grid;
		gap: var(--space-1);
		font-weight: 700;
	}

	.share-row input:focus-visible,
	.share-row button:focus-visible,
	form input:focus-visible,
	button:focus-visible {
		outline: 3px solid var(--color-accent);
		outline-offset: 2px;
	}

	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}

	@media (max-width: 480px) {
		.game-room {
			padding-bottom: 5rem;
		}
	}
</style>
