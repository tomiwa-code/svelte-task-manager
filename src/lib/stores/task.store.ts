import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import { localStorageUtil } from '$lib/utils/local-storage';
import type { TaskType } from '$lib/types/task.type';
import { generateId } from '$lib/utils/helper-func';

// Constants for localStorage keys
const TASKS_STORAGE_KEY = 'task-management-tasks';

// Initial tasks data
const initialTasks: TaskType[] = [
	{
		id: '1',
		title: 'Welcome to Task Manager',
		description: 'This is your first task. Edit or delete it to get started!',
		completed: false,
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString(),
		priority: 'medium'
	}
];

// Create writable store with localStorage persistence
function createTaskStore() {
	const storedTasks = browser ? localStorageUtil.getItem(TASKS_STORAGE_KEY) : null;
	const initialData = storedTasks ? JSON.parse(storedTasks) : initialTasks;

	const { subscribe, set, update } = writable(initialData);

	return {
		subscribe,
		set,
		// Add new task
		addTask: (taskData: Omit<TaskType, 'id' | 'completed' | 'createdAt' | 'updatedAt'>) =>
			update((tasks) => {
				const newTask = {
					id: generateId(),
					...taskData,
					completed: false,
					createdAt: new Date().toISOString(),
					updatedAt: new Date().toISOString()
				};
				const updatedTasks = [...tasks, newTask];
				if (browser) {
					localStorageUtil.setItem(TASKS_STORAGE_KEY, JSON.stringify(updatedTasks));
				}
				return updatedTasks;
			}),
		// Update existing task
		updateTask: (
			taskId: string,
			updates: Partial<Omit<TaskType, 'id' | 'createdAt' | 'updatedAt'>>
		) =>
			update((tasks) => {
				const updatedTasks = tasks.map((task: TaskType) =>
					task.id === taskId ? { ...task, ...updates, updatedAt: new Date().toISOString() } : task
				);
				if (browser) {
					localStorageUtil.setItem(TASKS_STORAGE_KEY, JSON.stringify(updatedTasks));
				}
				return updatedTasks;
			}),
		// Delete task
		deleteTask: (taskId: string) =>
			update((tasks) => {
				const updatedTasks = tasks.filter((task: TaskType) => task.id !== taskId);
				if (browser) {
					localStorageUtil.setItem(TASKS_STORAGE_KEY, JSON.stringify(updatedTasks));
				}
				return updatedTasks;
			}),
		// Toggle task completion
		toggleCompletion: (taskId: string) =>
			update((tasks) => {
				const updatedTasks = tasks.map((task: TaskType) =>
					task.id === taskId
						? { ...task, completed: !task.completed, updatedAt: new Date().toISOString() }
						: task
				);
				if (browser) {
					localStorageUtil.setItem(TASKS_STORAGE_KEY, JSON.stringify(updatedTasks));
				}
				return updatedTasks;
			}),
		// Clear all completed tasks
		clearCompleted: () =>
			update((tasks) => {
				const updatedTasks = tasks.filter((task: TaskType) => !task.completed);
				if (browser) {
					localStorageUtil.setItem(TASKS_STORAGE_KEY, JSON.stringify(updatedTasks));
				}
				return updatedTasks;
			})
	};
}

export const tasks = createTaskStore();
