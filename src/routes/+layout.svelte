<script>
	import '../app.css';

	import Navbar from '#lib/components/Navbar.svelte';
	import Footer from '#lib/components/Footer.svelte';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
</script>

<svelte:head>
	<title>Rui's Arcade</title>
</svelte:head>

<Navbar />

{@render children()}

<Footer />