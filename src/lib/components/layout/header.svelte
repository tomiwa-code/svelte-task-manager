<script lang="ts">
	import { page } from '$app/state';
	import { slide } from 'svelte/transition';
	import Button from '../ui/button.svelte';
	import { cubicOut } from 'svelte/easing';
	import { derived } from 'svelte/store';

	// Navigation items
	const navItems = [
		{ path: '/', label: 'Home' },
		{ path: '/about', label: 'About' }
	];

	let mobileMenuOpen = $state(false);

	// Check if current route is active
	const pathname = $derived(page.url.pathname);

	const toggleMobileMenu = () => {
		mobileMenuOpen = !mobileMenuOpen;
	};

	// styles
	const linkStyle =
		'flex items-center space-x-2 rounded-lg px-4 py-2 transition-color duration-200';
	const activeStyle = 'text-primary font-medium';
	const inactiveStyle = 'text-gray-600 hover:text-primary/80';
</script>

<header class="sticky top-0 z-50 border-b border-gray-200 bg-white">
	<div class="container mx-auto px-4">
		<div class="flex h-16 items-center justify-between">
			<!-- Logo -->
			<div class="flex items-center space-x-3">
				<div
					class="from-primary-500 to-primary-600 flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br shadow-md"
				>
					<span class="text-lg font-bold text-white">🧩</span>
				</div>
				<div>
					<h1 class="text-xl font-bold text-gray-800">TaskFlow</h1>
					<p class="text-xs text-gray-500">Manage your tasks efficiently</p>
				</div>
			</div>

			<!-- Desktop Navigation -->
			<nav class="hidden items-center space-x-1 md:flex">
				{#each navItems as item}
					<a
						href={item.path}
						class={[linkStyle, pathname === item.path ? activeStyle : inactiveStyle]}
						onclick={() => (mobileMenuOpen = false)}
					>
						<span>{item.label}</span>
					</a>
				{/each}
			</nav>

			<!-- Mobile menu button -->
			<div class="md:hidden">
				<Button
					onclick={toggleMobileMenu}
					variant="ghost"
					class="text-gray-600 transition-colors hover:bg-gray-100"
				>
					<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M4 6h16M4 12h16M4 18h16"
						></path>
					</svg>
				</Button>
			</div>
		</div>

		<!-- Mobile Navigation -->
		{#if mobileMenuOpen}
			<nav
				transition:slide={{ axis: 'y', easing: cubicOut, duration: 300 }}
				class="border-t border-gray-200 py-4 md:hidden"
			>
				<div class="flex flex-col space-y-2">
					{#each navItems as item}
						<a
							href={item.path}
							class={[linkStyle, pathname === item.path ? activeStyle : inactiveStyle]}
							onclick={() => (mobileMenuOpen = false)}
						>
							<span>{item.label}</span>
						</a>
					{/each}
				</div>
			</nav>
		{/if}
	</div>
</header>
