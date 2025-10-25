<script lang="ts">
	import type { ClassValue, SVGAttributes } from 'svelte/elements';

	export interface TaskIconProps extends SVGAttributes<SVGSVGElement> {
		size?: number;
		class?: ClassValue;
		color?: string;
	}

	let {
		size = 24,
		class: className = '',
		color = 'currentColor',
		...rest
	}: TaskIconProps = $props();

	const lucideStyle = 'lucide lucide-clipboard-list-icon lucide-clipboard-list';
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke={color}
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	class={[lucideStyle, className]}
	{...rest}><path d="M21.801 10A10 10 0 1 1 17 3.335" /><path d="m9 11 3 3L22 4" /></svg
>
