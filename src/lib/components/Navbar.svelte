<script>
	import { page } from '$app/state';
</script>

<header>
	<nav>
		<a href="/" class:active={page.url.pathname === '/'}>Home</a>
		<a href="/puzzle" class:active={page.url.pathname === '/puzzle'}>Puzzle</a>
		<a href="/2048" class:active={page.url.pathname === '/2048'}>2048</a>
		<a href="/about" class:active={page.url.pathname === '/about'}>About</a>
		<a href="/contact" class:active={page.url.pathname === '/contact'}>Contact</a>
	</nav>
</header>