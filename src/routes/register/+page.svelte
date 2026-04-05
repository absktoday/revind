<script lang="ts">
	import { enhance } from '$app/forms';
	import * as Card from '$lib/components/ui/card/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import { Label } from '$lib/components/ui/label/index.js';
	import { Button } from '$lib/components/ui/button/index.js';
	
	let { form } = $props();
</script>

<svelte:head>
	<title>Register - Revind</title>
</svelte:head>

<div class="max-w-md mx-auto mt-16 px-4">
	<Card.Root>
		<Card.Header>
			<Card.Title>Create an account</Card.Title>
			<Card.Description>Sign up to upload and share game clips</Card.Description>
		</Card.Header>
		<Card.Content>
			{#if form?.missing}
				<div class="mb-4 text-sm text-destructive font-medium border border-destructive/50 bg-destructive/10 p-3 rounded-md">
					All fields are required.
				</div>
			{/if}
			{#if form?.mismatch}
				<div class="mb-4 text-sm text-destructive font-medium border border-destructive/50 bg-destructive/10 p-3 rounded-md">
					Passwords do not match.
				</div>
			{/if}
			{#if form?.error}
				<div class="mb-4 text-sm text-destructive font-medium border border-destructive/50 bg-destructive/10 p-3 rounded-md">
					Error: {form.error}
				</div>
			{/if}

			<form method="POST" use:enhance class="space-y-4">
				<div class="space-y-2">
					<Label for="username">Username</Label>
					<Input type="text" id="username" name="username" value={form?.username ?? ''} required />
				</div>
				
				<div class="space-y-2">
					<Label for="email">Email</Label>
					<Input type="email" id="email" name="email" value={form?.email ?? ''} required />
				</div>
				
				<div class="space-y-2">
					<Label for="password">Password</Label>
					<Input type="password" id="password" name="password" required minlength={8} />
				</div>
				
				<div class="space-y-2">
					<Label for="passwordConfirm">Confirm Password</Label>
					<Input type="password" id="passwordConfirm" name="passwordConfirm" required minlength={8} />
				</div>

				<Button type="submit" class="w-full">Register</Button>
			</form>
		</Card.Content>
		<Card.Footer class="flex justify-center text-sm text-muted-foreground">
			<a href="/login" class="hover:text-primary transition-colors">Already have an account? Login</a>
		</Card.Footer>
	</Card.Root>
</div>
