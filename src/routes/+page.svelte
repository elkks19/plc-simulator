<script lang="ts">
	import { Background, BackgroundVariant, SvelteFlow } from "@xyflow/svelte";
	import { useUIState } from "$lib/UIState.svelte";

	import QuickAccessBar from "$lib/components/QuickAccessBar.svelte";
	import Sheet from "$lib/components/Sheet.svelte";
	import SimulationButton from "$lib/components/SimulationButton.svelte";

	import {
		Battery,
		DCPowerSupply,
		NCContact,
		NOContact,
		PushButton,
		Timer,
	} from "$lib/nodes";

	let uiState = useUIState();

	const nodeTypes = {
		battery: Battery,
		dcPowerSupply: DCPowerSupply,
		ncContact: NCContact,
		noContact: NOContact,
		pushButton: PushButton,
		timer: Timer,
	};
</script>

<main class="h-screen w-full flex flex-col overflow-hidden">
	<Sheet bind:this={uiState.sheet} />

	<QuickAccessBar />

	<SvelteFlow
		bind:nodes={uiState.nodes}
		bind:edges={uiState.edges}
		{nodeTypes}
	>
		<Background variant={BackgroundVariant.Dots} />
	</SvelteFlow>

	<!-- NOTE: THIS IS AN ABSOLUTE POSITIONED ELEMENT ON THE BOTTOM RIGHT PART OF THE PAGE -->
	<SimulationButton />
</main>
