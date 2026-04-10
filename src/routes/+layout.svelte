<script lang="ts">
	import './main.css';
	import favicon from '$lib/assets/favicon.svg';
  	import { SvelteFlowProvider } from '@xyflow/svelte';
  	import DnDProvider from '$lib/DnDProvider.svelte';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<SvelteFlowProvider>
	<DnDProvider>
		<main class="h-screen w-full flex flex-col overflow-hidden">
			{@render children()}
		</main>
	</DnDProvider>
</SvelteFlowProvider>
