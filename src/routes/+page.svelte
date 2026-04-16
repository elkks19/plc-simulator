<script lang="ts">
	import { useUIState } from "$lib/UIState.svelte";

	import QuickAccessBar from "$lib/components/QuickAccessBar.svelte";
	import ComponentsBar from "$lib/components/ComponentsBar.svelte";
	import Sheet from "$lib/components/Sheet.svelte";
	import SimulationButton from "$lib/components/SimulationButton.svelte";
	import Editor from "$lib/components/Editor.svelte";

	let uiState = useUIState();

</script>

<main class="h-screen w-full flex flex-col overflow-hidden">
	<Sheet bind:this={uiState.sheet} />

	<QuickAccessBar />

	<ComponentsBar />

	<Editor />

	<!-- NOTE: THIS IS AN ABSOLUTE POSITIONED ELEMENT ON THE BOTTOM RIGHT PART OF THE PAGE -->
	<SimulationButton />
</main>
