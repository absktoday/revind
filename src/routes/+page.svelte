<script lang="ts">
	import VideoCard from '$lib/components/VideoCard.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Revind | Self-Hosted Game Clips</title>
</svelte:head>

<div class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
	{#if data.clips.length === 0}
		<div class="text-center py-24 bg-card rounded-lg border border-dashed border-muted-foreground/30 text-muted-foreground flex flex-col items-center justify-center">
			<svg class="w-16 h-16 text-muted-foreground/50 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
			</svg>
			<h2 class="text-xl font-semibold text-foreground mb-2">No clips found</h2>
			<p>Be the first to share an epic moment!</p>
			{#if data.user}
				<a href="/upload" class="mt-6 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2">
					Upload a Clip
				</a>
			{/if}
		</div>
	{:else}
		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
			{#each data.clips as clip (clip.id)}
				<VideoCard {clip} />
			{/each}
		</div>
	{/if}
</div>
