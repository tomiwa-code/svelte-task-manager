<script lang="ts">
	import { tasks } from '$lib/stores/task.store';
	import type { TaskType } from '$lib/types/task.type';
	import { TASK_PRIORITIES } from '$lib/utils/constants';
	import { fly } from 'svelte/transition';
	import Button from '../ui/button.svelte';
	import SquarePen from '$lib/icons/square-pen.svelte';
	import { TrashIcon } from '$lib/icons';
	import Input from '../ui/input.svelte';
	import TextArea from '../ui/text-area.svelte';
	import Label from '../ui/label.svelte';
	import { alerts } from '$lib/stores/alerts.store';
	import { cubicOut } from 'svelte/easing';
	import Modal from '../ui/modal.svelte';

	interface TaskCardProps {
		task: TaskType;
		index: number;
	}

	let { task, index }: TaskCardProps = $props();

	let isEditing = $state(false);
	let editedTitle = $state('');
	let editedDescription = $state('');
	let openModal = $state(false);
	const editable = $derived(!task.completed);

	// Handle task completion toggle
	const toggleComplete = () => {
		tasks.toggleCompletion(task.id);
		if (!task.completed) {
			alerts.success('Task marked as completed');
		} else {
			alerts.info('Task marked as incomplete');
		}
	};

	// Handle task deletion
	const handleDeleteTask = () => {
		tasks.deleteTask(task.id);
		alerts.success('Task deleted');
	};

	// Start editing
	const startEditing = () => {
		isEditing = true;
		editedTitle = task.title;
		editedDescription = task.description;
	};

	// Save edits
	const saveEdits = () => {
		if (editedTitle.trim()) {
			tasks.updateTask(task.id, {
				title: editedTitle.trim(),
				description: editedDescription.trim()
			});
			isEditing = false;
			alerts.success('Task updated successfully');
		}
	};

	// Cancel editing
	const cancelEditing = () => {
		isEditing = false;
	};
</script>

<div
	in:fly={{ y: 20, delay: index * 150, duration: 400, easing: cubicOut }}
	class="mb-3 rounded-lg border border-gray-200 bg-white p-4 transition-shadow duration-200"
	class:opacity-50={task.completed}
>
	{#if isEditing}
		<div in:fly={{ y: 20, duration: 300 }}>
			<div class="space-y-2">
				<Label>Title</Label>
				<Input
					bind:value={editedTitle}
					placeholder="Task title"
					class={'mb-3 h-12 border-gray-300'}
				/>
			</div>

			<div class="space-y-2">
				<Label>Description</Label>
				<TextArea
					bind:value={editedDescription}
					class="mb-4 resize-none border-gray-300"
					placeholder="Task description"
					rows={3}
				/>
			</div>

			<div class="flex justify-end space-x-2">
				<Button variant="ghost" onclick={cancelEditing} class="text-gray-600 hover:bg-gray-100">
					Cancel
				</Button>

				<Button
					onclick={saveEdits}
					class="text-white hover:bg-blue-700"
					disabled={!editedTitle.trim()}
				>
					Save
				</Button>
			</div>
		</div>
	{:else}
		<div class="flex items-start justify-between">
			<div class="flex flex-1 items-start space-x-3">
				<input
					type="checkbox"
					checked={task.completed}
					onchange={toggleComplete}
					class="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
				/>
				<div class="flex-1">
					<a href={`/tasks/${task.id}`}>
						<h3 class:line-through={task.completed} class="font-semibold text-gray-800">
							{task.title}
						</h3>

						{#if task.description}
							<p class="mt-1 text-sm text-gray-600">{task.description}</p>
						{/if}
					</a>

					<div class="mt-2 flex items-center space-x-4 text-xs text-gray-500">
						<span class="{TASK_PRIORITIES[task.priority]?.color} rounded-full px-2 py-1">
							{TASK_PRIORITIES[task.priority]?.label}
						</span>
						<span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
					</div>
				</div>
			</div>

			{#if editable}
				<div class="ml-4 flex space-x-2">
					<Button
						onclick={startEditing}
						title="Edit task"
						variant="ghost"
						class="text-gray-600 hover:bg-gray-100"
					>
						<SquarePen />
					</Button>

					<Button
						onclick={() => (openModal = true)}
						title="Delete task"
						variant="ghost"
						class="bg-red-500 text-white hover:bg-red-600"
					>
						<TrashIcon />
					</Button>
				</div>
			{/if}
		</div>
	{/if}
</div>

{#if openModal}
	<Modal
		isOpen={openModal}
		onClose={() => (openModal = false)}
		title="Delete Task"
		description="Are you sure you want to delete this task. Once you do there's no going back."
		size="lg"
	>
		{#snippet content()}
			<div class="mt-5 flex w-full items-center justify-end gap-x-3">
				<Button
					onclick={() => (openModal = false)}
					variant={'ghost'}
					class="text-gray-600 hover:bg-gray-100"
				>
					Cancel
				</Button>

				<Button type="submit" onclick={handleDeleteTask} class="bg-red-500 text-white"
					>Delete</Button
				>
			</div>
		{/snippet}
	</Modal>
{/if}
