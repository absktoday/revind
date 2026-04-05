<script lang="ts">
	import { enhance } from '$app/forms';
	import { Label } from '$lib/components/ui/label/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import { Textarea } from '$lib/components/ui/textarea/index.js';
	import { Button } from '$lib/components/ui/button/index.js';
	import Upload from '@lucide/svelte/icons/upload';

	let { form } = $props();
	let loading = $state(false);
</script>

<svelte:head>
	<title>Upload Clip | Revind</title>
</svelte:head>

<div class="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
	<div class="bg-card text-card-foreground rounded-lg border p-6 shadow-sm">
		<div class="mb-6 flex items-center gap-2">
			<Upload class="text-primary h-6 w-6" />
			<h1 class="text-2xl font-bold">Upload Game Clip</h1>
		</div>

		{#if form?.error}
			<div
				class="bg-destructive/15 text-destructive border-destructive/20 mb-6 rounded-md border p-3 text-sm"
			>
				{form.error}
			</div>
		{/if}

		<form
			method="POST"
			enctype="multipart/form-data"
			use:enhance={() => {
				loading = true;
				return async ({ update }) => {
					await update();
					loading = false;
				};
			}}
			class="space-y-6"
		>
			<div class="space-y-2">
				<Label for="title">Title <span class="text-destructive">*</span></Label>
				<Input type="text" id="title" name="title" required placeholder="Epic 1v5 Clutch" />
			</div>

			<div class="space-y-2">
				<Label for="game_name">Game</Label>
				<Input type="text" id="game_name" name="game_name" placeholder="CS:GO, Valorant, etc." />
			</div>

			<div class="space-y-2">
				<Label for="description">Description</Label>
				<Textarea
					id="description"
					name="description"
					placeholder="Optional description or context..."
				/>
			</div>

			<div class="space-y-2">
				<Label for="video_file">Video File <span class="text-destructive">*</span></Label>
				<Input
					type="file"
					id="video_file"
					name="video_file"
					accept="video/*"
					required
					class="cursor-pointer"
				/>
				<p class="text-muted-foreground mt-1 text-xs">MP4, WebM, Ogg up to 100MB</p>
			</div>

			<div class="flex justify-end pt-4">
				<Button type="submit" disabled={loading}>
					{#if loading}
						<span
							class="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
						></span>
						Uploading...
					{:else}
						Upload Clip
					{/if}
				</Button>
			</div>
		</form>
	</div>
</div>
