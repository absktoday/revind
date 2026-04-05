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
		const passwordConfirm = data.get('passwordConfirm');
		const username = data.get('username');

		if (!email || !password || !passwordConfirm || !username || 
			typeof email !== 'string' || typeof password !== 'string' || 
			typeof passwordConfirm !== 'string' || typeof username !== 'string') {
			return fail(400, { missing: true });
		}

		if (password !== passwordConfirm) {
			return fail(400, { email, username, mismatch: true });
		}

		try {
			await locals.pb.collection('users').create({
				email,
				username,
				password,
				passwordConfirm
			});

			await locals.pb.collection('users').authWithPassword(email, password);
		} catch (e: any) {
			console.error('Register error:', e);
			return fail(400, { email, username, error: e.message || 'Failed to register' });
		}

		redirect(303, '/');
	}
};
