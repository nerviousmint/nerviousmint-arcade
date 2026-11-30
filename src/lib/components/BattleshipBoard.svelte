<script>
	import { isValidShot } from '@irensuzy/arcade-core';
	let { title, board, mode, canShoot, sunkShips = [] } = $props();
	let submittingCell = $state('');
	const columns = 'ABCDEFGHIJ';
</script>

<section class="board-panel" aria-label={title}>
	<h2>{title}</h2>
	<ul class="board-legend" aria-label="Board legend">
		{#if mode === 'own'}<li><span aria-hidden="true">■</span> Ship</li>{/if}
		<li><span aria-hidden="true">💥</span> Hit</li>
		<li><span aria-hidden="true">·</span> Miss</li>
		<li><span aria-hidden="true">💀</span> Sunk</li>
	</ul>
	<div class="board-column-labels" aria-hidden="true">
		<span></span>
		{#each columns as column}
			<span>{column}</span>
		{/each}
	</div>
	<div class="board-with-rows">
		<div class="board-row-labels" aria-hidden="true">
			{#each board as _, y}
				<span>{y + 1}</span>
			{/each}
		</div>
		<div class="battleship-grid">
			{#each board as row, y}
				{#each row as cell, x}
					{@const label = `${columns[x]}${y + 1}`}
					{@const isShip = mode === 'own' && Boolean(cell.ship)}
					{@const isSunk = cell.shot === 'hit' && (cell.sunk || (isShip && sunkShips.includes(cell.ship)))}
					{@const marker = isSunk ? '💀' : cell.shot === 'hit' ? '💥' : cell.shot === 'miss' ? '·' : isShip ? '■' : ''}
					{@const status = isSunk ? 'sunk' : cell.shot || (isShip ? cell.ship : 'not fired at')}
					{#if mode === 'target' && canShoot && isValidShot(board, x, y)}
						<form method="POST" action="?/shot" class="board-cell-form" onsubmit={() => (submittingCell = label)}>
							<input type="hidden" name="x" value={x} />
							<input type="hidden" name="y" value={y} />
							<button class="board-cell" type="submit" disabled={Boolean(submittingCell)} aria-label={`${label}, not fired at yet`}>
								{submittingCell === label ? '…' : marker}
							</button>
						</form>
					{:else}
						<div
							class="board-cell"
							class:cell-hit={cell.shot === 'hit' && !isSunk}
							class:cell-miss={cell.shot === 'miss'}
							class:cell-ship={isShip && !cell.shot}
							class:cell-sunk={isSunk}
							role="img"
							aria-label={`${label}, ${status}`}
						>{marker}</div>
					{/if}
				{/each}
			{/each}
		</div>
	</div>
</section>

<style>
	.board-panel {
		min-width: 0;
		margin: 0;
		border: 1px solid var(--color-border);
		border-radius: 10px;
		padding: var(--space-3);
		background: var(--color-nav);
	}

	.board-panel h2 {
		margin: 0 0 var(--space-3);
		font-size: 1.15rem;
	}

	.board-legend {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-1) var(--space-3);
		list-style: none;
		margin: 0 0 var(--space-3);
		padding: 0;
		font-size: 0.8rem;
	}

	.board-column-labels,
	.board-with-rows {
		display: grid;
		grid-template-columns: 1.25rem minmax(0, 1fr);
		gap: 0.2rem;
	}

	.board-column-labels {
		grid-template-columns: 1.25rem repeat(10, minmax(0, 1fr));
		margin-bottom: 0.2rem;
		text-align: center;
		font-size: 0.65rem;
		font-weight: 700;
	}

	.board-row-labels,
	.battleship-grid {
		display: grid;
		grid-template-rows: repeat(10, minmax(0, 1fr));
		gap: 0.15rem;
	}

	.board-row-labels span {
		display: grid;
		place-items: center;
		font-size: 0.65rem;
		font-weight: 700;
	}

	.battleship-grid {
		grid-template-columns: repeat(10, minmax(0, 1fr));
		grid-template-rows: repeat(10, minmax(0, 1fr));
		aspect-ratio: 1;
	}

	.board-cell-form {
		min-width: 0;
		min-height: 0;
		margin: 0;
	}

	.board-cell {
		display: grid;
		place-items: center;
		width: 100%;
		height: 100%;
		min-width: 0;
		min-height: 0;
		border: 1px solid #596d7a;
		border-radius: 2px;
		padding: 0;
		background: #e7f0f4;
		color: var(--color-text);
		font: inherit;
		font-size: clamp(0.55rem, 2vw, 0.85rem);
		font-weight: 700;
		cursor: default;
	}

	button.board-cell {
		cursor: pointer;
	}

	button.board-cell:hover:not(:disabled) {
		background: #c8e4ef;
	}

	.cell-ship {
		background: #9eb7a3;
	}

	.cell-hit {
		background: #f7c6b8;
		color: #7b1d10;
	}

	.cell-miss {
		background: #d7e2e9;
		color: #334b59;
	}

	.cell-sunk {
		border-color: #453852;
		background: #d8cce6;
	}

	.board-cell:focus-visible {
		position: relative;
		z-index: 1;
		outline: 3px solid var(--color-accent);
		outline-offset: 1px;
	}

	.board-cell:disabled {
		cursor: wait;
		opacity: 0.7;
	}
</style>
