<script lang="ts">
	import { Card, CardContent, CardFooter, CardHeader } from '$lib/components/ui/card/index.js';
	
	let { clip } = $props();

	const pbUrl = import.meta.env.VITE_PUBLIC_POCKETBASE_URL || 'http://127.0.0.1:8090';
	const videoUrl = `${pbUrl}/api/files/clips/${clip.id}/${clip.video_file}`;
	
	// Create a safe username or fallback
	const uploaderName = clip?.expand?.uploader?.username 
		|| clip?.expand?.uploader?.email?.split('@')[0] 
		|| 'Unknown User';

	const avatarUrl = clip?.expand?.uploader?.avatar
		? `${pbUrl}/api/files/users/${clip.expand.uploader.id}/${clip.expand.uploader.avatar}`
		: null;
		
	// Format relative date
    const date = new Date(clip.created);
    const dateStr = date.toLocaleDateString(undefined, { 
        month: 'short', 
        day: 'numeric', 
        year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined 
    });
</script>

<a href="/clip/{clip.id}" class="block group">
	<Card class="overflow-hidden hover:border-primary/50 transition-colors duration-200">
		<div class="aspect-video bg-black relative overflow-hidden">
			<!-- Static frame using a metadata snapshot trick (#t=0.1) -->
			<video 
				src="{videoUrl}#t=0.1"
				class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
				preload="metadata"
				muted 
				playsinline
			>
				<track kind="captions" />
			</video>
			<div class="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300"></div>
		</div>
		<CardHeader class="p-4 pb-2">
			<h3 class="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">{clip.title}</h3>
			{#if clip.game_name}
				<p class="text-sm text-muted-foreground line-clamp-1">{clip.game_name}</p>
			{/if}
		</CardHeader>
		<CardFooter class="p-4 pt-0 flex items-center justify-between">
			<div class="flex items-center gap-2">
				{#if avatarUrl}
					<img src={avatarUrl} alt={uploaderName} class="w-6 h-6 rounded-full object-cover bg-muted" />
				{:else}
					<div class="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
						{uploaderName.charAt(0).toUpperCase()}
					</div>
				{/if}
				<span class="text-sm text-foreground/80 line-clamp-1">{uploaderName}</span>
			</div>
			<span class="text-xs text-muted-foreground flex-shrink-0">{dateStr}</span>
		</CardFooter>
	</Card>
</a>
