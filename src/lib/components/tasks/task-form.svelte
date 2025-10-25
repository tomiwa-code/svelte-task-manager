<script lang="ts">
	import { alerts } from '$lib/stores/alerts.store';
	import { tasks } from '$lib/stores/task.store';
	import type { TaskPriority } from '$lib/types/task.type';
	import { TASK_PRIORITIES } from '$lib/utils/constants';
	import Button from '../ui/button.svelte';
	import Input from '../ui/input.svelte';
	import Label from '../ui/label.svelte';
	import TextArea from '../ui/text-area.svelte';

	let { onClose } = $props();

	let title = $state('');
	let description = $state('');
	let priority = $state<TaskPriority>('medium');
	let isSubmitting = $state(false);

	// Handle form submission
	async function handleSubmit() {
		if (!title.trim()) {
			alerts.error('Please fill all the required fields');
			return;
		}

		isSubmitting = true;

		// Simulate async operation
		await new Promise((resolve) => setTimeout(resolve, 500));

		tasks.addTask({
			title: title.trim(),
			description: description.trim(),
			priority
		});

		alerts.success('New task added');
		onClose();

		// Reset form
		resetForm();
	}

	const resetForm = () => {
		title = '';
		description = '';
		priority = 'medium';
		isSubmitting = false;
	};
</script>

<form onsubmit={handleSubmit} class="rounded-lg border border-gray-200 bg-white p-6">
	<div class="space-y-4">
		<!-- Title Input -->
		<div class="space-y-2">
			<Label for="title">Task Title *</Label>
			<Input
				bind:value={title}
				id="title"
				type="text"
				placeholder="What needs to be done?"
				class="h-12 border-gray-300"
				required
			/>
		</div>

		<!-- Description Textarea -->
		<div class="space-y-2">
			<Label for="description">Description</Label>
			<TextArea
				bind:value={description}
				placeholder="Add more details about this task..."
				id="description"
				rows={3}
				class={'resize-none border-gray-300'}
			/>
		</div>

		<!-- Priority Select -->
		<div class="space-y-2">
			<Label for="priority">Priority</Label>
			<select
				bind:value={priority}
				id="priority"
				class="w-full rounded-lg border border-gray-300 p-3 text-gray-700 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
			>
				{#each Object.entries(TASK_PRIORITIES) as [key, value]}
					<option value={key}>{value.label}</option>
				{/each}
			</select>
		</div>
	</div>
</form>

<!-- Footer Buttons -->
<div class="mt-5 flex w-full items-center justify-end gap-x-3">
	<Button
		onclick={onClose}
		loading={isSubmitting}
		variant={'ghost'}
		class="text-gray-600 hover:bg-gray-100"
	>
		Cancel
	</Button>

	<Button
		type="submit"
		onclick={handleSubmit}
		disabled={isSubmitting}
		loading={isSubmitting}
		class="text-white"
	>
		{#if isSubmitting}
			Adding Task...
		{:else}
			Add Task
		{/if}
	</Button>
</div>
