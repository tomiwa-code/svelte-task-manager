import { writable } from 'svelte/store';

// Filter types store
export const FILTER_TYPES = writable('all');

// Task priorities
export const TASK_PRIORITIES = {
	low: { label: 'Low', color: 'bg-green-100 text-green-800' },
	medium: { label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
	high: { label: 'High', color: 'bg-red-100 text-red-800' }
};
