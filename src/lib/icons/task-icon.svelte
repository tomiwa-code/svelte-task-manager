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
	fill="none"
	viewBox="0 0 24 24"
	stroke={color}
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	class={[lucideStyle, className]}
	{...rest}
	><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path
		d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
	/><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path d="M8 16h.01" /></svg
>
