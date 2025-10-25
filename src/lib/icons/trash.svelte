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
	{...rest}
	><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path
		d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
	/></svg
>
