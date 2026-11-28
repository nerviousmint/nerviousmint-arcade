<script lang="ts">
	import '../app.css';

	import Navbar from '#lib/components/Navbar.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import type { LayoutProps } from './$types';
	import { afterNavigate, beforeNavigate } from '$app/navigation';

	/** @type {{children: import('svelte').Snippet}} */
	let { children, data }: LayoutProps = $props();
	let isNavigating = $state(false);

	beforeNavigate(() => {
		isNavigating = true;
	});

	afterNavigate(() => {
		isNavigating = false;
	});
</script>

<svelte:head>
	<title>Rui's Arcade</title>
</svelte:head>

<Navbar user={data.user} />

<div class="page-loading" class:visible={isNavigating} role="status" aria-live="polite">
	{#if isNavigating}Loading page…{/if}
</div>

{@render children()}

<Footer />
