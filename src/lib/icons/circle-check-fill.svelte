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
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	width={size}
	height={size}
	viewBox="0 0 48 48"
	class={[className]}
	{...rest}
	><defs
		><mask id="SVGIQLGgV2F"
			><g fill="none" stroke-linejoin="round" stroke-width="4"
				><path
					fill="#fff"
					stroke="#fff"
					d="M24 44a19.94 19.94 0 0 0 14.142-5.858A19.94 19.94 0 0 0 44 24a19.94 19.94 0 0 0-5.858-14.142A19.94 19.94 0 0 0 24 4A19.94 19.94 0 0 0 9.858 9.858A19.94 19.94 0 0 0 4 24a19.94 19.94 0 0 0 5.858 14.142A19.94 19.94 0 0 0 24 44Z"
				/><path stroke="#000" stroke-linecap="round" d="m16 24l6 6l12-12" /></g
			></mask
		></defs
	><path fill="currentColor" d="M0 0h48v48H0z" mask="url(#SVGIQLGgV2F)" /></svg
>
