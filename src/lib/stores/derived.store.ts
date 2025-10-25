import { FILTER_TYPES } from '$lib/utils/constants';
import { derived } from 'svelte/store';
import { tasks } from './task.store';
import type { TaskType } from '$lib/types/task.type';

// Derived store for filtered tasks
export const filteredTasks = derived([tasks, FILTER_TYPES], ([$tasks, $filter]) => {
	switch ($filter) {
		case 'completed':
			return $tasks.filter((task: TaskType) => task.completed);
		case 'pending':
			return $tasks.filter((task: TaskType) => !task.completed);
		default:
			return $tasks;
	}
});

// Derived store for task statistics
export const taskStats = derived(tasks, ($tasks) => {
	const total = $tasks.length;
	const completed = $tasks.filter((task: TaskType) => task.completed).length;
	const pending = total - completed;
	const completionRate = total > 0 ? (completed / total) * 100 : 0;

	return {
		total,
		completed,
		pending,
		completionRate: Math.round(completionRate)
	};
});

// Derived store for tasks by priority
export const tasksByPriority = derived(tasks, ($tasks) => {
	const priorityOrder: Record<TaskType['priority'], number> = { high: 3, medium: 2, low: 1 };
	return [...$tasks].sort(
		(a: TaskType, b: TaskType) => priorityOrder[b.priority] - priorityOrder[a.priority]
	);
});
