<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	// Types Declaration
	type Variants = 'default' | 'outline' | 'destructive' | 'secondary' | 'ghost' | 'link';
	type Sizes = 'default' | 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg';
	interface ButtonType extends HTMLButtonAttributes {
		children: Snippet;
		variant?: Variants;
		size?: Sizes;
		type?: 'button' | 'submit' | 'reset' | null;
		disabled?: boolean;
		loading?: boolean;
		class?: ClassValue;
	}

	const {
		type = 'button',
		variant = 'default',
		size = 'default',
		disabled,
		loading,
		children,
		class: className,
		...rest
	}: ButtonType = $props();

	// Variant styles
	const variantStyles = {
		default: 'bg-primary text-primary-foreground hover:bg-primary/90',
		destructive:
			'bg-red-500 text-white hover:bg-red-500/90 focus-visible:ring-red-500/20 dark:focus-visible:ring-red-500/40 dark:bg-red-500/60',
		outline:
			'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
		secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
		ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
		link: 'text-primary underline-offset-4 hover:underline'
	};

	// Sizes
	const sizes = {
		default: 'h-9 px-4 py-2 has-[>svg]:px-3',
		sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
		lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
		icon: 'size-9',
		'icon-sm': 'size-8',
		'icon-lg': 'size-10'
	};

	// button styles
	const defaultStyles =
		"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive cursor-pointer";
</script>

<button
	{...rest}
	{type}
	class={[defaultStyles, variantStyles[variant], sizes[size], className]}
	{disabled}
>
	{#if loading}
		<span
			class="mr-2 inline-block size-4 animate-spin rounded-full border border-white border-t-transparent"
		></span>
	{/if}
	{@render children()}
</button>
