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
	><path d="m13.5 8.5-5 5" /><path d="m8.5 8.5 5 5" /><circle cx="11" cy="11" r="8" /><path
		d="m21 21-4.3-4.3"
	/></svg
>
