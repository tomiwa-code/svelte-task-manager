// localStorage utility with error handling
export const localStorageUtil = {
	getItem: (key: string) => {
		try {
			return localStorage.getItem(key);
		} catch (error) {
			console.warn('localStorage access failed:', error);
			return null;
		}
	},

	setItem: (key: string, value: any) => {
		try {
			localStorage.setItem(key, value);
		} catch (error) {
			console.warn('localStorage set failed:', error);
		}
	},

	removeItem: (key: string) => {
		try {
			localStorage.removeItem(key);
		} catch (error) {
			console.warn('localStorage remove failed:', error);
		}
	}
};
