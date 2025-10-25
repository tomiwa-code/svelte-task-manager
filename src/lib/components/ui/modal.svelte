<script lang="ts">
	import type { Snippet } from 'svelte';
	import { fade, scale } from 'svelte/transition';
	import Button from './button.svelte';
	import { onDestroy, onMount } from 'svelte';

	interface ModalProps {
		content: Snippet;
		footer?: Snippet;
		isOpen: boolean;
		title: string;
		description: string;
		size?: 'sm' | 'md' | 'lg' | 'xl';
		onClose: () => void;
	}

	let {
		isOpen = false,
		title,
		description,
		size = 'md',
		onClose,
		content,
		footer
	}: ModalProps = $props();

	// Size classes
	const sizeClasses = {
		sm: 'max-w-md',
		md: 'max-w-lg',
		lg: 'max-w-2xl',
		xl: 'max-w-4xl'
	};

	onMount(() => {
		if (isOpen) {
			document.addEventListener('keydown', handleKeydown);
			document.body.style.overflow = 'hidden';
		} else {
			document.removeEventListener('keydown', handleKeydown);
			document.body.style.overflow = 'unset';
		}
	});

	// Handle backdrop click
	const handleBackdropClick = (event: Event) => {
		if (event.target === event.currentTarget) {
			onClose();
		}
	};

	// Handle escape key
	const handleKeydown = (event: KeyboardEvent) => {
		if (event.key === 'Escape') {
			onClose();
		}
	};

	// Cleanup on destroy
	onDestroy(() => {
		document.removeEventListener('keydown', handleKeydown);
		document.body.style.overflow = 'unset';
	});
</script>

{#if isOpen}
	<div
		onclick={handleBackdropClick}
		role="button"
		tabindex="0"
		onkeydown={handleKeydown}
		transition:fade
		class="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
	>
		<div
			transition:scale={{ duration: 300 }}
			class={[
				sizeClasses[size],
				'flex max-h-[90vh] w-full flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-xl'
			]}
		>
			<!-- Header -->
			{#if title}
				<div class="relative mb-3 flex flex-col gap-y-1">
					<h2 class="text-xl font-semibold text-gray-800">
						{title}
					</h2>

					<p class="text-base text-gray-600">
						{description}
					</p>

					<Button
						title="close modal"
						variant="ghost"
						onclick={onClose}
						class=" absolute top-0 right-0 hover:bg-gray-100 hover:text-gray-600"
					>
						<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M6 18L18 6M6 6l12 12"
							/>
						</svg>
					</Button>
				</div>
			{/if}

			<!-- Content -->
			<div class="flex-1 overflow-auto">
				{@render content()}
			</div>

			<!-- Footer (optional) -->
			{#if footer}
				<div class="mt-4 flex items-center justify-end space-x-3 pt-2">
					{@render footer()}
				</div>
			{/if}
		</div>
	</div>
{/if}

<style>
	:global(.modal-open) {
		overflow: hidden;
	}
</style>
