import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	try {
		const result = await locals.pb.collection('clips').getList(1, 50, {
			sort: '-created',
			expand: 'uploader'
		});
		return {
			clips: result.items
		};
	} catch (err) {
		console.error('Failed to load clips:', err);
		return {
			clips: []
		};
	}
};
