<script lang="ts">
	import Button from '$lib/components/ui/button.svelte';
	import { cubicOut } from 'svelte/easing';
	import { fade, fly } from 'svelte/transition';

	const features = [
		{
			icon: '⚡',
			title: 'Lightning Fast',
			description: 'Built with Svelte for exceptional performance'
		},
		{ icon: '🎨', title: 'Beautiful UI', description: 'Modern design with Tailwind CSS v4' },
		{ icon: '💾', title: 'Local Storage', description: 'Your data stays secure on your device' },
		{ icon: '🔄', title: 'Real-time Sync', description: 'Instant updates with Svelte stores' },
		{ icon: '📱', title: 'Responsive', description: 'Works perfectly on all devices' },
		{
			icon: '🎯',
			title: 'Productivity Focused',
			description: 'Clean interface that gets out of your way'
		}
	];
</script>

<div in:fade={{ duration: 500 }} class="mx-auto max-w-4xl">
	<!-- Hero Section -->
	<div class="mt-10 mb-12 text-center">
		<div
			class="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100 shadow-lg"
		>
			<span class="text-2xl text-white">🧩</span>
		</div>

		<h1 class="mb-4 text-4xl font-bold text-gray-800">About TaskFlow</h1>

		<p class="mx-auto max-w-2xl text-xl text-gray-600">
			A modern, intuitive task management application built with Svelte and Tailwind CSS
		</p>
	</div>

	<!-- Features Grid -->
	<div class="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each features as feature, idx}
			<div
				in:fly|global={{ duration: 400, x: -10, delay: idx * 100, easing: cubicOut }}
				class="card card-hover p-6 text-center"
			>
				<div class="mb-4 text-3xl">{feature.icon}</div>
				<h3 class="mb-2 text-lg font-semibold text-gray-800">{feature.title}</h3>
				<p class="text-gray-600">{feature.description}</p>
			</div>
		{/each}
	</div>

	<!-- Stats Section -->
	<div class="card mb-12 p-8">
		<h2 class="mb-6 text-center text-2xl font-bold text-gray-800">Why Choose TaskFlow?</h2>
		<div class="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
			<div>
				<div class="text-primary-600 text-2xl font-bold">100%</div>
				<div class="text-gray-600">Free</div>
			</div>
			<div>
				<div class="text-success-600 text-2xl font-bold">0</div>
				<div class="text-gray-600">Tracking</div>
			</div>
			<div>
				<div class="text-warning-600 text-2xl font-bold">∞</div>
				<div class="text-gray-600">Tasks</div>
			</div>
			<div>
				<div class="text-info-600 text-2xl font-bold">1.0</div>
				<div class="text-gray-600">Version</div>
			</div>
		</div>
	</div>

	<!-- CTA Section -->
	<div class="text-center">
		<div class="card from-primary-50 to-primary-100 border-primary-200 bg-linear-to-br p-8">
			<h2 class="mb-4 text-2xl font-bold text-gray-800">Ready to Get Organized?</h2>
			<p class="mx-auto mb-6 max-w-md text-gray-600">
				Start managing your tasks efficiently with TaskFlow. It's free, fast, and focused on your
				productivity.
			</p>

			<a href="/">
				<Button size="lg" class="text-white">🚀 Start Managing Tasks</Button>
			</a>
		</div>
	</div>
</div>
