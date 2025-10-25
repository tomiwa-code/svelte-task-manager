<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import Header from '$lib/components/layout/header.svelte';
	import AlertWrapper from '$lib/components/alert/alert-wrapper.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
	<Header />
	{@render children()}
	<AlertWrapper />
</div>
