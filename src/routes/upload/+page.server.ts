import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.pb.authStore.isValid) {
		throw redirect(303, '/login');
	}
	return {};
};

export const actions: Actions = {
	default: async ({ request, locals }) => {
		if (!locals.pb.authStore.isValid || !locals.user) {
			throw redirect(303, '/login');
		}

		const formData = await request.formData();
		const videoFile = formData.get('video_file') as File;
		
		if (!videoFile || videoFile.size === 0) {
            return fail(400, { error: 'Video file is required' });
        }

		// Set the uploader to the current user
		formData.append('uploader', locals.user.id);

		try {
			await locals.pb.collection('clips').create(formData);
		} catch (err: any) {
			console.error('Upload Error:', err);
			return fail(400, { error: err?.message || 'Failed to upload clip' });
		}

		throw redirect(303, '/');
	}
};
