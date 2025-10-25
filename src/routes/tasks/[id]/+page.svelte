<script lang="ts">
	import { page } from '$app/state';
	import { fade } from 'svelte/transition';
	import { goto } from '$app/navigation';
	import { tasks } from '$lib/stores/task.store';
	import type { TaskType } from '$lib/types/task.type';
	import Button from '$lib/components/ui/button.svelte';
	import { SearchXIcon } from '$lib/icons';

	// Get task ID from route params
	const taskId = page.params.id;

	// Find the current task
	const currentTask = $tasks.find((task: TaskType) => task.id === taskId);
</script>

<div in:fade={{ duration: 500 }}>
	<!-- Header -->
	<header class="mt-5">
		<div class="container mx-auto px-4 py-4">
			<div class="flex items-center justify-between">
				<button
					on:click={() => goto('/')}
					class="flex items-center space-x-2 font-medium text-blue-600 hover:text-blue-800"
				>
					← Back to Tasks
				</button>
				<h1 class="text-2xl font-bold text-gray-700">Task Details</h1>
			</div>
		</div>
	</header>

	<main class="container mx-auto max-w-2xl px-4 py-8">
		{#if currentTask}
			<!-- Task Detail Card -->
			<div class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
				<div class="border-b border-gray-200 p-6">
					<div class="flex items-start justify-between">
						<h2
							class="text-2xl font-bold text-gray-800 {currentTask.completed ? 'line-through' : ''}"
						>
							{currentTask.title}
						</h2>
						<span
							class="rounded-full px-3 py-1 text-sm {currentTask.completed
								? 'bg-green-100 text-green-800'
								: 'bg-yellow-100 text-yellow-800'}"
						>
							{currentTask.completed ? 'Completed' : 'Pending'}
						</span>
					</div>

					{#if currentTask.description}
						<p class="mt-4 text-lg leading-relaxed text-gray-600">
							{currentTask.description}
						</p>
					{/if}
				</div>

				<div class="bg-gray-50 p-6">
					<div class="grid grid-cols-2 gap-4 text-sm">
						<div>
							<span class="font-semibold text-gray-700">Priority:</span>
							<span
								class="ml-2 rounded-full px-2 py-1 capitalize {currentTask.priority === 'high'
									? 'bg-red-100 text-red-800'
									: currentTask.priority === 'medium'
										? 'bg-yellow-100 text-yellow-800'
										: 'bg-green-100 text-green-800'}"
							>
								{currentTask.priority}
							</span>
						</div>
						<div>
							<span class="font-semibold text-gray-700">Created:</span>
							<span class="ml-2 text-gray-600">
								{new Date(currentTask.createdAt).toLocaleDateString()}
							</span>
						</div>
						<div>
							<span class="font-semibold text-gray-700">Last Updated:</span>
							<span class="ml-2 text-gray-600">
								{new Date(currentTask.updatedAt).toLocaleDateString()}
							</span>
						</div>
						<div>
							<span class="font-semibold text-gray-700">Task ID:</span>
							<span class="ml-2 font-mono text-xs text-gray-600">{currentTask.id}</span>
						</div>
					</div>
				</div>
			</div>
		{:else}
			<!-- Loading/Not Found State -->
			<div class="py-12 text-center">
				<div class="mb-4 flex items-center justify-center">
					<SearchXIcon size={70} class="text-gray-600" />
				</div>

				<h3 class="mb-1 text-xl font-semibold text-gray-700">
					{#if $tasks.length === 0}
						No tasks found
					{:else}
						Task not found
					{/if}
				</h3>

				<p class="mb-6 text-gray-500">
					The task you're looking for doesn't exist or may have been deleted.
				</p>

				<Button onclick={() => goto('/')} class="text-white">Return to Home</Button>
			</div>
		{/if}
	</main>
</div>
