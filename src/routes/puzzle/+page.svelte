<main>
        <h1>The Mini Crossword</h1>
        <!--theme hint-->
        <p>Whispers from the Restricted Section... This puzzle is deeply tied to the Wizarding World! Test your magical knowledge across Hogwarts, spells, and legendary creatures.</p>
        <section class="rules">
            <!--brief introduct-->
            <h2>How to Play</h2>
            <ul>
            <li><strong>Type:</strong> Click or tap any white cell to enter a letter (1 character per square).</li>
            <li><strong>Navigation:</strong> Press <strong>Tab</strong> to jump to the next square.</li>
            <li><strong>Clue & Solution:</strong> Check the Across and Down clues below, and expand the bottom section to reveal answers.</li>
            </ul>
        </section>
        <!--clues for across and down-->
        <section class="clues">
            <h3>Across</h3>
            <ul>
                <li>2. Harry Potter's red-haired best friend.</li>
                <li>4. What kind of magical creature is Dobby?</li>
                <li>6. In British author J. K. Rowling's novels, what is the first name of “the Boy Who Lived”?</li>

            </ul>
            <h3>Down</h3>
            <ul>
                <li>1. A female magic-user, like Hermione Granger or Professor McGonagall.</li>
                <li>3. A bird that delivers letters in the wizarding world.</li> 
                <li>5. What a magical broomstick allows its rider to do.</li>
            </ul>
         </section>

            <!--grid start here-->
            <!--first row-->
            <!--beginning of one word and need input-->
        <div class="crossword-container">
            <div class="grid" data-number="1">
                <input type="text" maxlength="1" aria-label="Row 1, column 1, 1 Down">
            </div>

            <!--black space, no input, tab should skip this blocked cell-->
            <div class="block" aria-hidden="true"></div>

            <div class="grid" data-number="2">
                <input type="text" maxlength="1" aria-label="Row 1, column 3, 2 Across">
            </div>

            <div class="grid" data-number="3">
                <input type="text" maxlength="1" aria-label="Row 1, column 4, 2 Across, 3 Down">
            </div>

            <div class="grid">
                <input type="text" maxlength="1" aria-label="Row 1, column 5, 1 Down">
            </div>

            <!--second row-->
            <div class="grid">
                <input type="text" maxlength="1" aria-label="Row 2, column 1, 1 Down">
            </div>

            <div class="block" aria-hidden="true"></div>

            <div class="block" aria-hidden="true"></div>

            <div class="grid">
                <input type="text" maxlength="1" aria-label="Row 2, column 4, 1 Down">
            </div>

            <div class="block" aria-hidden="true"></div>

            <!--third row-->
            <div class="grid">
                <input type="text" maxlength="1" aria-label="Row 3, column 1, 1 Down">
            </div>

            <div class="block" aria-hidden="true"></div>

            <div class="grid" data-number="4">
                <input type="text" maxlength="1" aria-label="Row 3, column 3, 4 Across">
            </div>

            <div class="grid">
                <input type="text" maxlength="1" aria-label="Row 3, column 4, 3 Down, 4 Across">
            </div>

            <div class="grid" data-number="5">
                <input type="text" maxlength="1" aria-label="Row 3, column 5, 4 Across, 5 Down">
            </div>

            <!--fourth row-->
            <div class="grid">
                <input type="text" maxlength="1" aria-label="Row 4, column 1, 1 Down">
            </div>

            <div class="block" aria-hidden="true"></div>

            <div class="block" aria-hidden="true"></div>

            <div class="block" aria-hidden="true"></div>

            <div class="grid">
                <input type="text" maxlength="1" aria-label="Row 4, column 5, 5 Down">
            </div>

            <!--fifth row-->
            <div class="grid" data-number="6">
                <input type="text" maxlength="1" aria-label="Row 5, column 1, 1 Down, 6 Across">
            </div>

            <div class="grid">
                <input type="text" maxlength="1" aria-label="Row 5, column 2, 6 Across">
            </div>

            <div class="grid">
                <input type="text" maxlength="1" aria-label="Row 5, column 3, 6 Across">
            </div>

            <div class="grid">
                <input type="text" maxlength="1" aria-label="Row 5, column 4, 6 Across">
            </div>

            <div class="grid">
                <input type="text" maxlength="1" aria-label="Row 5, column 5, 5 Down, 6 Across">
            </div>
        </div>



    <!--solution-->
    <h3>Solution</h3>
    <details>
        <summary>Are you a true wizard? Reveal the solution</summary>
        <div class="Answer">
            <h4>Across</h4>
            <ul>
                <li>2.RON</li>
                <li>4.ELf</li>
                <li>6.HARRY</li>
            </ul>

            <h4>Down</h4>
            <ul>
                <li>1.WITCH</li>
                <li>3.OWL</li>
                <li>5.FLY</li>
            </ul>
        </div>
    </details>
    </main>

<style>
	.crossword-container {
		display: grid;
		grid-template-columns: repeat(5, minmax(44px, 1fr));
		gap: 0;
		width: fit-content;
		margin: 0 auto;
	}

	.crossword-container .block {
		background-color: black;
	}

	.crossword-container .grid {
		background-color: var(--color-bg);
		border: 1px black solid;
		position: relative;
		aspect-ratio: 1;
		min-height: 0;
		min-width: 0;
	}

	.grid input {
		width: 100%;
		height: 100%;
		border: none;
		background-color: transparent;
		padding: 0;
		text-align: center;
	}

	.crossword-container .grid[data-number]::before {
		content: attr(data-number);
		position: absolute;
		top: 0;
		left: 0;
		font-size: 0.8rem;
	}

	@media (max-width: 480px) {
		.crossword-container {
			width: 100%;
			max-width: 100%;
			grid-template-columns: repeat(5, minmax(0, 1fr));
		}
	}

	.grid input:focus {
		outline: 3px solid var(--color-accent);
	}
</style>