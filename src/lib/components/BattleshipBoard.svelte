<script>
	import { isValidShot } from '@irensuzy/arcade-core';
	let { title, board, mode, canShoot } = $props();
	let submittingCell = $state('');
	const columns = 'ABCDEFGHIJ';
</script>

<section class="board-panel" aria-label={title}>
	<h2>{title}</h2>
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
					{@const marker = cell.shot === 'hit' ? (cell.sunk ? 'S' : 'X') : cell.shot === 'miss' ? '·' : mode === 'own' && cell.ship ? '■' : ' '}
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
							class:cell-hit={cell.shot === 'hit'}
							class:cell-miss={cell.shot === 'miss'}
							class:cell-ship={mode === 'own' && cell.ship && !cell.shot}
							aria-label={`${label}${cell.shot === 'hit' ? ', hit' : cell.shot === 'miss' ? ', miss' : mode === 'own' && cell.ship ? `, ${cell.ship}` : ', not fired at'}`}
						>{marker}</div>
					{/if}
				{/each}
			{/each}
		</div>
	</div>
</section>
