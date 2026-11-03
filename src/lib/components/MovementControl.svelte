<script>
	let { tryMove, newGame } = $props();
</script>

<div class="controls">
	<div class="arrows">
		<button onclick={() => tryMove('up')}>Up</button>
		<button onclick={() => tryMove('left')}>Left</button>
		<button onclick={() => tryMove('down')}>Down</button>
		<button onclick={() => tryMove('right')}>Right</button>
	</div>

	<button class="restart" onclick={newGame}>Restart</button>
</div>

<style>
	.controls {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-3);
		margin: 0 auto var(--space-4);
	}

	.arrows {
		display: grid;
		grid-template-columns: repeat(3, 4.5rem);
		grid-template-rows: repeat(3, 2.75rem);
		gap: var(--space-2);
	}

	.arrows button:nth-child(1) {
		grid-column: 2;
		grid-row: 1;
	}

	.arrows button:nth-child(2) {
		grid-column: 1;
		grid-row: 2;
	}

	.arrows button:nth-child(3) {
		grid-column: 2;
		grid-row: 3;
	}

	.arrows button:nth-child(4) {
		grid-column: 3;
		grid-row: 2;
	}

	.controls button {
		width: 100%;
		min-height: 44px;
		padding: var(--space-2);
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		background-color: var(--color-button);
		color: var(--color-nav);
		border: none;
		border-radius: 4px;
		font-weight: 700;
		font-family: var(--font-family);
		cursor: pointer;
	}

	.controls button:focus-visible {
		outline: 2px solid var(--color-accent);
		outline-offset: 2px;
	}

	.restart {
		min-width: 12rem;
		padding: var(--space-2) var(--space-5);
		background-color: var(--color-accent);
	}

	/* on-screen arrows only for phones */
	@media (min-width: 481px) {
		.arrows {
			display: none;
		}
	}
</style>
