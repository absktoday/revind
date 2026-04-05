<script lang="ts">
	import { enhance } from '$app/forms';
	import * as Card from '$lib/components/ui/card/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import { Label } from '$lib/components/ui/label/index.js';
	import { Button } from '$lib/components/ui/button/index.js';

	let { form } = $props();
</script>

<svelte:head>
	<title>Login - Revind</title>
</svelte:head>

<div class="max-w-md mx-auto mt-16 px-4">
	<Card.Root>
		<Card.Header>
			<Card.Title>Welcome back</Card.Title>
			<Card.Description>Enter your credentials to access your account</Card.Description>
		</Card.Header>
		<Card.Content>
			{#if form?.missing}
				<div class="mb-4 text-sm text-destructive font-medium border border-destructive/50 bg-destructive/10 p-3 rounded-md">
					Email and password are required.
				</div>
			{/if}
			{#if form?.incorrect}
				<div class="mb-4 text-sm text-destructive font-medium border border-destructive/50 bg-destructive/10 p-3 rounded-md">
					Invalid email or password.
				</div>
			{/if}

			<form method="POST" use:enhance class="space-y-4">
				<div class="space-y-2">
					<Label for="email">Email</Label>
					<Input type="email" id="email" name="email" value={form?.email ?? ''} required />
				</div>
				
				<div class="space-y-2">
					<Label for="password">Password</Label>
					<Input type="password" id="password" name="password" required />
				</div>

				<Button type="submit" class="w-full">Login</Button>
			</form>
		</Card.Content>
		<Card.Footer class="flex justify-center text-sm text-muted-foreground">
			<a href="/register" class="hover:text-primary transition-colors">Don't have an account? Sign up</a>
		</Card.Footer>
	</Card.Root>
</div>
