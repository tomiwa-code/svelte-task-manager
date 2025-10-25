export type TaskType = {
	id: string;
	title: string;
	description: string;
	completed: boolean;
	createdAt: string;
	updatedAt: string;
	priority: TaskPriority;
};

export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskSortType = keyof Omit<TaskType, 'id' | 'description'>;

export type SortOptionsType = {
	value: TaskSortType;
	label: string;
};
