<script lang="ts">
	import { filteredTasks, taskStats } from '$lib/stores/derived.store';
	import TaskList from '$lib/components/tasks/task-list.svelte';
	import TaskFilters from '$lib/components/tasks/task-filters.svelte';
	import { fade } from 'svelte/transition';
	import { ClipboardPenIcon } from '$lib/icons';
</script>

<svelte:head>
	<title>Task Manager - Organize Your Life</title>
	<meta name="description" content="A beautiful and efficient task management application" />
</svelte:head>

<div in:fade={{ duration: 500 }}>
	<main class="container mx-auto max-w-4xl px-4 py-8">
		<!-- Welcome Section -->
		<div class="mb-8 text-center">
			<h1 class="mb-2 text-4xl font-bold text-gray-800">🧩 Task Manager</h1>
			<p class="text-gray-600">Organize your tasks efficiently and boost your productivity</p>
		</div>

		<!-- Stats Overview -->
		<div class="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
			<div class="rounded-lg bg-white p-4 text-center">
				<div class="text-2xl font-bold text-blue-600">{$taskStats.total}</div>
				<div class="text-sm text-gray-600">Total Tasks</div>
			</div>
			<div class="rounded-lg bg-white p-4 text-center">
				<div class="text-2xl font-bold text-green-600">{$taskStats.completed}</div>
				<div class="text-sm text-gray-600">Completed</div>
			</div>
			<div class="rounded-lg bg-white p-4 text-center">
				<div class="text-2xl font-bold text-yellow-600">{$taskStats.pending}</div>
				<div class="text-sm text-gray-600">Pending</div>
			</div>
			<div class="rounded-lg bg-white p-4 text-center">
				<div class="text-2xl font-bold text-purple-600">{$taskStats.completionRate}%</div>
				<div class="text-sm text-gray-600">Completion Rate</div>
			</div>
		</div>

		<!-- Task Filters -->
		<TaskFilters />

		<!-- Task List -->
		<TaskList />

		<!-- Empty State -->
		{#if $filteredTasks.length === 0}
			<div class="py-12 text-center">
				<div class="mb-4">
					<ClipboardPenIcon size={72} class="mx-auto text-gray-500" />
				</div>
				<h3 class="text-xl font-semibold text-gray-700">
					{#if $taskStats.total === 0}
						No tasks yet!
					{:else}
						No tasks match your filter
					{/if}
				</h3>
				<p class="text-gray-500">
					{#if $taskStats.total === 0}
						Create your first task using the form above.
					{:else}
						Try changing your filter to see more tasks.
					{/if}
				</p>
			</div>
		{/if}
	</main>
</div>

<style>
	.container {
		max-width: 1200px;
	}
</style>
