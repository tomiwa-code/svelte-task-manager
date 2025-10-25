<script lang="ts">
	import type { ClassValue, HTMLTextareaAttributes } from 'svelte/elements';

	interface TextAreaProps extends HTMLTextareaAttributes {
		value: string | number;
		class?: ClassValue;
	}

	let { value = $bindable(), class: className, ...rest }: TextAreaProps = $props();

	const textAreaDefaultStyle =
		'border-input placeholder:text-muted-foreground aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:cursor-not-allowed disabled:opacity-50 text-gray-600 md:text-sm focus:ring focus:ring-primary';
</script>

<textarea data-slot="textarea" {...rest} bind:value class={[textAreaDefaultStyle, className]}
></textarea>
