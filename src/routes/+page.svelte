<script lang="ts">
	import QuickAccessBar from "$lib/components/QuickAccessBar.svelte";
	import { Background, BackgroundVariant, SvelteFlow } from "@xyflow/svelte";
    import Timer from "$lib/nodes/Timer.svelte";
    import NCContact from "$lib/nodes/NCContact.svelte";
	import PositivePower from "$lib/nodes/PositivePower.svelte";
    import { useUIState } from "$lib/UIState.svelte";

	let uiState = useUIState();

  	const nodeTypes = {
		timer: Timer,
		noContact: NCContact,
		positivePower: PositivePower,
	};
</script>

<QuickAccessBar />

<div class="size-full z-1">
	<SvelteFlow
		bind:nodes={uiState.nodes}
		bind:edges={uiState.edges}
		{nodeTypes}
	>
		<Background variant={BackgroundVariant.Dots}/>
	</SvelteFlow>
</div>
