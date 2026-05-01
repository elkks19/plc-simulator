<script lang="ts">
	import "./main.css";
	import favicon from "$lib/assets/favicon.svg?url";
	import { SvelteFlowProvider } from "@xyflow/svelte";
	import { Toaster } from "$lib/components/ui/sonner";
	import DnDProvider from "$lib/DnDProvider.svelte";

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<SvelteFlowProvider>
	<DnDProvider>
		<Toaster position="top-right" />

		{@render children()}
	</DnDProvider>
</SvelteFlowProvider>
