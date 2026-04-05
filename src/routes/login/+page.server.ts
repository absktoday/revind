import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	if (locals.user) {
		redirect(303, '/');
	}
};

export const actions: Actions = {
	default: async ({ request, locals }) => {
		const data = await request.formData();
		const email = data.get('email');
		const password = data.get('password');

		if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
			return fail(400, { email, missing: true });
		}

		try {
			await locals.pb.collection('users').authWithPassword(email, password);
		} catch (e: any) {
			console.error('Login error:', e);
			return fail(400, { email, incorrect: true });
		}

		redirect(303, '/');
	}
};
