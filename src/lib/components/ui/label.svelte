<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLLabelAttributes } from 'svelte/elements';

	interface LabelProps extends HTMLLabelAttributes {
		class?: ClassValue;
		children: Snippet;
	}

	let { class: className, children, ...rest }: LabelProps = $props();
	const labelDefaultStyle =
		'flex items-center gap-2 text-sm text-gray-700 leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50';
</script>

<label data-slot="label" class={[labelDefaultStyle, className]} {...rest}>
	{@render children()}
</label>
