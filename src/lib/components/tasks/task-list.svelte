<script lang="ts">
	import TaskCard from './task-card.svelte';
	import { filteredTasks } from '$lib/stores/derived.store';
	import type { SortOptionsType, TaskPriority, TaskSortType, TaskType } from '$lib/types/task.type';
	import Button from '../ui/button.svelte';

	interface TaskListProps {
		showHeader?: boolean;
	}

	let { showHeader = true }: TaskListProps = $props();
	let sortBy: TaskSortType = $state('createdAt');
	let sortDirection = $state('desc');

	const sortTasks = (taskList: TaskType[]): TaskType[] => {
		return [...taskList].sort((a, b) => {
			let aValue: string | number = a[sortBy] as any;
			let bValue: string | number = b[sortBy] as any;

			// Handle dates
			if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
				// parse date strings to numbers
				const aTime = new Date(aValue as string).getTime();
				const bTime = new Date(bValue as string).getTime();
				aValue = aTime;
				bValue = bTime;
			}

			// Handle priority sorting
			else if (sortBy === 'priority') {
				const priorityOrder: Record<TaskPriority, number> = {
					high: 3,
					medium: 2,
					low: 1
				};
				aValue = priorityOrder[aValue as TaskPriority];
				bValue = priorityOrder[bValue as TaskPriority];
			}

			// Handle completion status
			else if (sortBy === 'completed') {
				aValue = aValue ? 1 : 0;
				bValue = bValue ? 1 : 0;
			} else {
				aValue = aValue as string;
				bValue = bValue as string;
			}

			if (aValue === bValue) {
				return 0; // keep original order when equal
			}

			const comparison = aValue < bValue ? -1 : 1;
			return sortDirection === 'asc' ? comparison : -comparison;
		});
	};

	// Sort tasks based on current sort criteria
	let sortedTasks = $derived.by(() => sortTasks($filteredTasks));

	const handleSort = (field: TaskSortType) => {
		if (sortBy === field) {
			sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
		} else {
			sortBy = field;
			sortDirection = 'desc';
		}
	};

	// Sort options
	const sortOptions: SortOptionsType[] = [
		{ value: 'createdAt', label: 'Date Created' },
		{ value: 'updatedAt', label: 'Last Updated' },
		{ value: 'priority', label: 'Priority' },
		{ value: 'title', label: 'Title' },
		{ value: 'completed', label: 'Status' }
	];
</script>

<div class="w-full">
	<!-- Header with sort controls -->
	{#if showHeader && sortTasks.length > 0}
		<div
			class="shadow-soft mb-6 flex flex-col rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
		>
			<div class="mb-4 flex items-center space-x-4 sm:mb-0">
				<span class="text-sm font-medium text-gray-700">Sort by:</span>
				<div class="flex flex-wrap gap-2">
					{#each sortOptions as option}
						<Button
							variant={'ghost'}
							class={`${sortBy === option.value ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-50'}`}
							onclick={() => handleSort(option.value)}
						>
							<span>{option.label}</span>
							{#if sortBy === option.value}
								<span class="text-xs">
									{sortDirection === 'asc' ? '↑' : '↓'}
								</span>
							{/if}
						</Button>
					{/each}
				</div>
			</div>
		</div>
	{/if}

	<!-- Task List -->
	<div class="space-y-4">
		{#each sortedTasks as task, idx (task.id)}
			<TaskCard {task} index={idx} />
		{/each}
	</div>
</div>
