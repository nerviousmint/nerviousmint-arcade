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
