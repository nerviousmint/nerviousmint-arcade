<script>
	let { totalScore, highestScore } = $props();
</script>

<div class="score" aria-live="polite">
	<div class="score-box">
		<span>Score</span>
		<strong>{totalScore}</strong>
	</div>

	<div class="score-box">
		<span>Best</span>
		<strong>{highestScore}</strong>
	</div>
</div>

<style>
	.score {
		display: flex;
		gap: var(--space-2);
		width: 100%;
	}

	.score-box {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: space-between;
		background-color: var(--color-nav);
		border: 1px solid var(--color-border);
		border-radius: 4px;
		padding: var(--space-2) var(--space-3);
		min-height: 44px;
	}

	.score-box span {
		font-size: 1.125rem;
		font-weight: 700;
		color: var(--color-text-other);
	}

	.score-box strong {
		font-size: 1.75rem;
		font-weight: 700;
		color: var(--color-accent);
	}
</style>
