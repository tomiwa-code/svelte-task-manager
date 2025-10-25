<script lang="ts">
	import { fly } from 'svelte/transition';
	import { onMount } from 'svelte';
	import {
		CircleCheckFillIcon,
		ErrorRoundedFillIcon,
		InfoFillIcon,
		WarningFillIcon
	} from '$lib/icons';
	import Button from '../ui/button.svelte';
	import { cubicOut } from 'svelte/easing';

	let { message, type = 'default', duration, isVisible, onclose } = $props();

	let timer: ReturnType<typeof setTimeout>;
	let progress = $state(100);
	let startTime = $state(0);

	// Start progress bar animation
	const startProgressBar = () => {
		if (duration > 0) {
			startTime = Date.now();
			const updateProgress = () => {
				const elapsed = Date.now() - startTime;
				progress = Math.max(0, 100 - (elapsed / duration) * 100);

				if (progress > 0) {
					requestAnimationFrame(updateProgress);
				}
			};
			requestAnimationFrame(updateProgress);
		}
	};

	// Auto-dismiss after duration
	onMount(() => {
		if (isVisible && duration > 0) {
			clearTimeout(timer);
			timer = setTimeout(() => {
				handleClose();
			}, duration);

			startProgressBar();
		}
	});

	const handleClose = () => {
		clearTimeout(timer);
		isVisible = false;
		// Wait for exit animation to complete before removing
		setTimeout(() => {
			onclose();
		}, 300);
	};

	// Pause timer on hover
	const handleMouseEnter = () => {
		clearTimeout(timer);
	};

	const handleMouseLeave = () => {
		if (duration > 0) {
			timer = setTimeout(
				() => {
					handleClose();
				},
				duration * (progress / 100)
			);
		}
	};

	const isSuccess = type === 'success';
	const isError = type === 'error';
	const isInfo = type === 'info';
	const isWarning = type === 'warning';

	const defaultStyle = 'bg-gray-50 text-gray-800 rounded-lg min-w-[400px] min-h-14 p-5';
	const successStyle = 'bg-emerald-50! text-emerald-800!';
	const errorStyle = 'bg-red-50! text-red-800!';
	const infoStyle = 'bg-blue-50! text-blue-800!';
	const warningStyle = 'bg-amber-50! text-amber-800!';
</script>

{#if isVisible}
	<div
		class={[
			defaultStyle,
			isSuccess && successStyle,
			isError && errorStyle,
			isInfo && infoStyle,
			isWarning && warningStyle
		]}
		onmouseenter={handleMouseEnter}
		onmouseleave={handleMouseLeave}
		role="alert"
		aria-live="polite"
		in:fly|global={{ y: 100, duration: 500, easing: cubicOut }}
	>
		<div class={'flex items-center gap-x-2'}>
			{#if isSuccess}
				<CircleCheckFillIcon class="text-emerald-600" />
			{:else if isInfo}
				<InfoFillIcon class="text-blue-600" />
			{:else if isError}
				<ErrorRoundedFillIcon class="text-red-600" />
			{:else if isWarning}
				<WarningFillIcon class="text-amber-600" />
			{:else}
				<CircleCheckFillIcon class="text-gray-800" />
			{/if}

			<div class="">{message}</div>

			<Button
				variant="ghost"
				class="absolute top-0 right-2 z-999"
				onclick={handleClose}
				title="Dismiss notification"
				aria-label="Close notification"
			>
				&times;
			</Button>
		</div>
	</div>
{/if}
