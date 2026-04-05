import { error, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	try {
		const clip = await locals.pb.collection('clips').getOne(params.id, {
			expand: 'uploader'
		});

		let comments = [];
		try {
			const commentsResult = await locals.pb.collection('comments').getList(1, 100, {
				filter: `clip="${params.id}"`,
				sort: '-created',
				expand: 'author'
			});
			comments = commentsResult.items;
		} catch (err) {
			console.error('Failed to fetch comments', err);
		}

		return {
			clip,
			comments
		};
	} catch (err) {
		console.error('Failed to fetch clip', err);
		throw error(404, 'Clip not found');
	}
};

export const actions: Actions = {
	default: async ({ request, locals, params }) => {
		if (!locals.pb.authStore.isValid || !locals.user) {
			return fail(401, { error: 'Unauthorized' });
		}

		const formData = await request.formData();
		const content = formData.get('content')?.toString()?.trim();

		if (!content) {
			return fail(400, { error: 'Comment cannot be empty' });
		}

		try {
			await locals.pb.collection('comments').create({
				content,
				clip: params.id,
				author: locals.user.id
			});
			return { success: true };
		} catch (err: any) {
			console.error('Failed to create comment', err);
			return fail(400, { error: err.message || 'Failed to post comment' });
		}
	}
};
