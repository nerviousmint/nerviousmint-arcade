<script>
	import { fade } from 'svelte/transition';
	let { board } = $props();
</script>

<div class="board">
	{#each board as row, i (i)}
		{#each row as cell, j (`${i}${j}`)}
			<div class="cell tile-{cell}" class:empty={cell === 0}>
				{#if cell !== 0}
					<span transition:fade>{cell}</span>
				{/if}
			</div>
		{/each}
	{/each}
</div>

<style>
	.board {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: var(--space-2);
		padding: var(--space-2);
		background-color: var(--color-border);
		border-radius: 8px;
		width: 100%;
	}

	.cell {
		background-color: var(--color-nav);
		border-radius: 4px;
		aspect-ratio: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 700;
		font-size: 1.5rem;
		color: var(--color-text);
		min-height: 56px;
	}

	.cell:empty,
	.tile-0 {
		background-color: var(--color-bg);
	}

	.tile-2 { background-color: var(--tile-2); }
	.tile-4 { background-color: var(--tile-4); }
	.tile-8 { background-color: var(--tile-8); }
	.tile-16 { background-color: var(--tile-16); }
	.tile-32 { background-color: var(--tile-32); }
	.tile-64 { background-color: var(--tile-64); }
	.tile-128 { background-color: var(--tile-128); }
	.tile-256 { background-color: var(--tile-256); }
	.tile-512 { background-color: var(--tile-512); }
	.tile-1024 { background-color: var(--tile-1024); }
	.tile-2048 { background-color: var(--tile-2048); }

	.tile-64,
	.tile-128,
	.tile-256,
	.tile-512,
	.tile-1024,
	.tile-2048 {
		color: var(--color-nav);
	}

	.tile-1024,
	.tile-2048 {
		font-size: 1.125rem;
	}

	@media (max-width: 480px) {
		.cell {
			font-size: 1.25rem;
			min-height: 0;
		}
	}
</style>
