export const gameState = $state({
	board: [
		[0, 0, 0, 0],
		[0, 0, 0, 0],
		[0, 0, 0, 0],
		[0, 0, 0, 0]
	],
	currentScore: 0,
	highestScore: 0,
	win: false,
	gameOver: false
});