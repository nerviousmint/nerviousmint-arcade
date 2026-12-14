<script>
	import { page } from '$app/state';
	let { user = null } = $props();
	let isLoggingOut = $state(false);
</script>

<header>
	<nav>
		<a href="/" class:active={page.url.pathname === '/'}>Home</a>
		<a href="/puzzle" class:active={page.url.pathname === '/puzzle'}>Puzzle</a>
		<a href="/2048" class:active={page.url.pathname === '/2048'}>2048</a>
		<a href="/games/battleship" class:active={page.url.pathname.startsWith('/games/battleship')}>Battleship</a>
		<a href="/games/liars-dice" class:active={page.url.pathname.startsWith('/games/liars-dice')}>Liar's Dice</a>
		<a href="/about" class:active={page.url.pathname === '/about'}>About</a>
		<a href="/contact" class:active={page.url.pathname === '/contact'}>Contact</a>
		{#if user}
			<div class="nav-account">
				<span class="nav-user" title={user.email}>{user.email}</span>
				<form method="POST" action="/logout" onsubmit={() => (isLoggingOut = true)}>
					<button class="nav-button" type="submit" disabled={isLoggingOut}>
						{isLoggingOut ? 'Logging out…' : 'Log out'}
					</button>
				</form>
			</div>
		{:else}
			<a href="/login" class:active={page.url.pathname === '/login'}>Log in</a>
			<a href="/register" class:active={page.url.pathname === '/register'}>Sign up</a>
		{/if}
	</nav>
</header>

<style>
	header {
		width: 100%;
		background-color: var(--color-nav);
		position: sticky;
		top: 0;
	}

	nav {
		max-width: 72rem;
		margin: 0 auto;
		padding: 0 var(--space-3);
		display: flex;
		align-items: center;
		flex-wrap: wrap;
	}

	nav a {
		align-items: center;
		min-height: 44px;
		display: inline-flex;
		font-weight: 700;
		text-decoration: none;
		padding: 0 var(--space-2);
		color: var(--color-accent);
	}

	nav a:focus-visible {
		outline: 2px solid var(--color-accent);
		outline-offset: 2px;
	}

	nav a.active {
		background-color: var(--color-accent);
		color: var(--color-nav);
		border-radius: 4px;
	}

	.nav-account {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		margin-inline-start: auto;
		min-width: 0;
		max-width: 100%;
	}

	.nav-user {
		color: var(--color-text-other);
		font-size: 0.85rem;
		max-width: 28ch;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.nav-button {
		min-height: 2.25rem;
		border: 0;
		border-radius: 6px;
		padding: 0.25rem 0.75rem;
		background: var(--color-button);
		color: white;
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	.nav-button:focus-visible {
		outline: 3px solid var(--color-accent);
		outline-offset: 2px;
	}

	.nav-account form {
		flex: 0 0 auto;
	}

	.nav-button:disabled {
		cursor: wait;
		opacity: 0.7;
	}

	@media (max-width: 480px) {
		header {
			position: fixed;
			top: auto;
			left: 0;
			right: 0;
			bottom: 0;
		}

		nav a {
			flex: 1;
			justify-content: center;
			padding: 0;
			font-size: 0.75rem;
		}
	}
</style>
