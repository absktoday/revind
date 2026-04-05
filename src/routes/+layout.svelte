<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { Button } from '$lib/components/ui/button/index.js';

	let { data, children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="min-h-screen bg-background text-foreground flex flex-col font-sans">
	<header class="border-b shadow-sm z-10 w-full relative bg-card">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between h-16">
				<div class="flex items-center">
					<a href="/" class="flex-shrink-0 flex items-center gap-2">
						<span class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">Revind</span>
					</a>
				</div>
				<div class="flex items-center space-x-4">
					{#if data.user}
						<div class="flex items-center space-x-3">
							<Button href="/upload" size="sm" class="gap-2">Upload</Button>
							{#if data.user.avatar}
								<img src={import.meta.env.VITE_PUBLIC_POCKETBASE_URL || 'http://127.0.0.1:8090' + '/api/files/users/' + data.user.id + '/' + data.user.avatar} alt="Avatar" class="w-8 h-8 rounded-full bg-muted object-cover border" />
							{:else}
								<div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground border">
									{(data.user.username || data.user.email).charAt(0).toUpperCase()}
								</div>
							{/if}
							<span class="text-sm font-medium hidden sm:block text-muted-foreground">{data.user.username || data.user.email}</span>
							<form method="POST" action="/logout">
								<Button type="submit" variant="outline" size="sm">Logout</Button>
							</form>
						</div>
					{:else}
						<Button href="/login" variant="ghost" size="sm">Login</Button>
						<Button href="/register" size="sm">Sign up</Button>
					{/if}
				</div>
			</div>
		</div>
	</header>

	<main class="flex-1 w-full relative">
		{@render children()}
	</main>
</div>
