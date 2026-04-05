<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button/index.js';
	import { Textarea } from '$lib/components/ui/textarea/index.js';

	let { data, form } = $props();

	const pbUrl = import.meta.env.VITE_PUBLIC_POCKETBASE_URL || 'http://127.0.0.1:8090';
	
	// Pre-compute URLs and safe texts
	const clip = data.clip;
	const videoUrl = `${pbUrl}/api/files/clips/${clip.id}/${clip.video_file}`;
	
	const uploaderName = clip?.expand?.uploader?.username 
		|| clip?.expand?.uploader?.email?.split('@')[0] 
		|| 'Unknown User';

	const avatarUrl = clip?.expand?.uploader?.avatar
		? `${pbUrl}/api/files/users/${clip.expand.uploader.id}/${clip.expand.uploader.avatar}`
		: null;

	let isSubmitting = $state(false);

	// Safe date formatter function
	function formatDate(dateStr: string) {
		const date = new Date(dateStr);
		return date.toLocaleDateString(undefined, { 
			year: 'numeric', 
			month: 'short', 
			day: 'numeric',
            hour: 'numeric',
            minute: '2-digit'
		});
	}
</script>

<svelte:head>
	<title>{clip.title} | Revind</title>
	<meta property="og:title" content={clip.title} />
	<meta property="og:description" content={clip.description || `Watch ${clip.title} on Revind`} />
	<!-- Standard specific meta for video embedding -->
	<meta property="og:video" content={videoUrl} />
	<meta property="og:type" content="video.other" />
</svelte:head>

<div class="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
	<!-- Video Player Section -->
	<div class="border-border overflow-hidden rounded-xl border bg-black shadow-lg">
		<!-- Native HTML5 Video Element -->
		<video 
			src={videoUrl} 
			class="aspect-video max-h-[70vh] w-full object-contain"
			controls
			autoplay
			playsinline
		>
            <track kind="captions" />
			Your browser does not support the video tag.
		</video>
	</div>

	<!-- Clip Details -->
	<div class="bg-card text-card-foreground rounded-lg border p-6 shadow-sm">
		<h1 class="mb-2 text-3xl font-bold">{clip.title}</h1>
        {#if clip.game_name}
            <span class="text-primary bg-primary/10 mb-4 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium">
                {clip.game_name}
            </span>
        {/if}
		
		<div class="mt-2 flex items-center gap-4 border-y py-4">
			{#if avatarUrl}
				<img src={avatarUrl} alt={uploaderName} class="bg-muted h-12 w-12 rounded-full border object-cover" />
			{:else}
				<div class="bg-primary/10 text-primary flex h-12 w-12 items-center justify-center rounded-full border text-lg font-bold">
					{uploaderName.charAt(0).toUpperCase()}
				</div>
			{/if}
			<div>
				<p class="text-lg font-semibold">{uploaderName}</p>
				<p class="text-muted-foreground text-sm">{formatDate(clip.created)}</p>
			</div>
		</div>

		{#if clip.description}
			<div class="text-foreground/90 mt-6 whitespace-pre-wrap">
				{clip.description}
			</div>
		{/if}
	</div>

	<!-- Comments Section -->
	<div class="bg-card text-card-foreground rounded-lg border p-6 shadow-sm">
		<h2 class="mb-6 text-2xl font-bold">Comments ({data.comments.length})</h2>

		{#if data.user}
			<form 
				method="POST" 
				class="mb-10"
				use:enhance={() => {
					isSubmitting = true;
					return async ({ update }) => {
						await update();
						isSubmitting = false;
					}
				}}
			>
				<div class="space-y-3">
					{#if form?.error}
						<div class="text-destructive text-sm font-medium">{form.error}</div>
					{/if}
					<Textarea 
						name="content" 
						placeholder="Add a comment..." 
						class="min-h-[4rem] resize-y" 
						required 
					/>
					<div class="flex justify-end">
						<Button type="submit" disabled={isSubmitting}>
							{isSubmitting ? 'Posting...' : 'Comment'}
						</Button>
					</div>
				</div>
			</form>
		{:else}
			<div class="bg-muted mb-10 rounded-md p-4 text-center">
				<p class="text-muted-foreground">You must be logged in to post a comment.</p>
				<a href="/login" class="text-primary mt-2 inline-block font-medium hover:underline">Log in</a>
			</div>
		{/if}

		<div class="space-y-8">
			{#each data.comments as comment (comment.id)}
				{@const authorName = comment.expand?.author?.username || comment.expand?.author?.email?.split('@')[0] || 'Unknown User'}
				{@const authorAvatar = comment.expand?.author?.avatar ? `${pbUrl}/api/files/users/${comment.expand.author.id}/${comment.expand.author.avatar}` : null}
				
				<div class="flex gap-4">
					{#if authorAvatar}
						<img src={authorAvatar} alt={authorName} class="bg-muted h-10 w-10 flex-shrink-0 rounded-full border object-cover" />
					{:else}
						<div class="bg-primary/10 text-primary flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border text-sm font-bold">
							{authorName.charAt(0).toUpperCase()}
						</div>
					{/if}
					<div>
						<div class="flex items-baseline gap-2">
							<span class="font-semibold">{authorName}</span>
							<span class="text-muted-foreground text-xs">{formatDate(comment.created)}</span>
						</div>
						<p class="text-foreground/90 mt-1 whitespace-pre-wrap">{comment.content}</p>
					</div>
				</div>
			{:else}
				<p class="text-muted-foreground py-8 text-center">No comments yet. Be the first to comment!</p>
			{/each}
		</div>
	</div>
</div>
