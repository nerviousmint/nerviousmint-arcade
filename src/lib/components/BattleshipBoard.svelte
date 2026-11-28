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
