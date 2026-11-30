<script>
	import { move, spawn, hasMoves, score } from '@irensuzy/arcade-core';
	import ScoreBoard from '#lib/components/ScoreBoard.svelte';
	import GameBoard from '#lib/components/GameBoard.svelte';
	import MovementControl from '#lib/components/MovementControl.svelte';
	import { gameState } from '#lib/sharedState.svelte.js';

	// derived: calculated from win and gameOver
	let statusMessage = $derived.by(() => {
    if (gameState.gameOver) {
        return 'Game Over!';
    }

    if (gameState.win) {
        return 'You win! You can keep playing.';
    }

    return '';
});

	function newGame() {
		gameState.currentScore = 0;
		gameState.win = false;
		gameState.gameOver = false;

		gameState.board = [
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[0, 0, 0, 0],
			[0, 0, 0, 0]
		];
		gameState.board = spawn(gameState.board);
		gameState.board = spawn(gameState.board);
	}

    // check valid move or not
    function sameBoard(board1, board2) {
	for (let i = 0; i < 4; i++) {
		for (let j = 0; j < 4; j++) {
			if (board1[i][j] !== board2[i][j]) {
				return false;
			}
		}
	}

	return true;
}

	function tryMove(direction) {
		if (gameState.gameOver) {
			return;
		}

		const newBoard = move(gameState.board, direction);

        // Do nothing if the board did not change
        if (sameBoard(gameState.board, newBoard)) {
            return;
        }

		const earnedScore = score(newBoard);

        // Update current score
        gameState.currentScore += earnedScore;

        // Update highest score
        if (gameState.currentScore > gameState.highestScore) {
            gameState.highestScore = gameState.currentScore;
        }

        // Spawn a new tile after a valid move
        gameState.board = spawn(newBoard);

        // Check whether player reached 2048
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (gameState.board[i][j] === 2048) {
                    gameState.win = true;
                }
            }
        }

        // Check whether any move is still possible
        if (!hasMoves(gameState.board)) {
            gameState.gameOver = true;
        }
    }
    // keyboard player
	function handleKey(event) {
		if (event.key === 'ArrowUp') {
			event.preventDefault();
			tryMove('up');
		} else if (event.key === 'ArrowDown') {
			event.preventDefault();
			tryMove('down');
		} else if (event.key === 'ArrowLeft') {
			event.preventDefault();
			tryMove('left');
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			tryMove('right');
		}
	}
    
</script>

<svelte:window onkeydown={handleKey} />

<svelte:head>
	<title>2048 | Rui's Arcade</title>
</svelte:head>

<main class="game">
	<section class="game-header">
		<h1>2048</h1>
		<p>Start to Play! Move and reach 2048!</p>
	</section>

	<div class="game-board-area">
		<ScoreBoard totalScore={gameState.currentScore} highestScore={gameState.highestScore} />
		<GameBoard board={gameState.board} />
		<MovementControl {tryMove} {newGame} />

		<p class="message" aria-live="polite">{statusMessage}</p>
	</div>

</main>

<style>
	.game {
		max-width: 28rem;
	}

	.game-header {
		margin-bottom: var(--space-3);
	}

	.game-header h1 {
		margin-bottom: var(--space-1);
		font-size: 2.5rem;
		font-weight: 700;
	}

	.game-header p {
		margin: 0;
	}

	.game-board-area {
		width: 100%;
		max-width: 26rem;
		margin: 0 auto var(--space-4);
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.message {
		font-size: 1.75rem;
		font-weight: 700;
		text-align: center;
		color: var(--color-accent);
	}

	@media (max-width: 480px) {
		.game {
			max-width: 100%;
		}

		.game-board-area {
			max-width: 100%;
		}
	}
</style>