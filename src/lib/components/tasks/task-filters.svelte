<script lang="ts">
	import { CircleCheckIcon, ClipboardClockIcon, TaskIcon } from '$lib/icons';
	import { FILTER_TYPES } from '$lib/utils/constants';
	import Button from '../ui/button.svelte';
	import Modal from '../ui/modal.svelte';
	import TaskForm from './task-form.svelte';

	const filterOptions = [
		{ value: 'all', label: 'All Tasks' },
		{ value: 'pending', label: 'Pending' },
		{ value: 'completed', label: 'Completed' }
	];

	let openModal = $state(false);
</script>

<div class="mb-6 rounded-lg border border-gray-200 bg-white p-4">
	<div class="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
		<!-- Filter Buttons -->
		<div class="flex space-x-2">
			{#each filterOptions as option}
				<Button
					variant={'ghost'}
					class={`${$FILTER_TYPES === option.value ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-blue-50'}`}
					onclick={() => ($FILTER_TYPES = option.value)}
				>
					<span>
						{#if option.value === 'all'}
							<TaskIcon />
						{:else if option.value === 'pending'}
							<ClipboardClockIcon />
						{:else if option.value === 'completed'}
							<CircleCheckIcon />
						{/if}
					</span>
					<span>{option.label}</span>
				</Button>
			{/each}
		</div>

		<Button class="text-white" onclick={() => (openModal = true)}>Add Task</Button>
	</div>
</div>

{#if openModal}
	<Modal
		isOpen={openModal}
		onClose={() => (openModal = false)}
		title="Add Task"
		description="Fill in the details below to create a new task."
		size="lg"
	>
		{#snippet content()}
			<div class="mt-3">
				<TaskForm onClose={() => (openModal = false)} />
			</div>
		{/snippet}
	</Modal>
{/if}
