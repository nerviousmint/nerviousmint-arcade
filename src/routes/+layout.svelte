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

<style>
	.page-loading {
		position: fixed;
		z-index: 10;
		top: 0;
		left: 0;
		width: 100%;
		padding: 0.35rem;
		transform: translateY(-110%);
		background: var(--color-button);
		color: white;
		text-align: center;
		font-weight: 700;
		transition: transform 120ms ease-out;
	}

	.page-loading.visible {
		transform: translateY(0);
	}
</style>
