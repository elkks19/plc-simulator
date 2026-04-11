<script lang="ts">
	import ncRelayContactImg from "$lib/assets/nc-relay-contact.png";
    import { useUIState } from "$lib/UIState.svelte";
	import { Position, type NodeProps } from "@xyflow/svelte";
	import { Handle } from "@xyflow/svelte";

	let { id, data }: NodeProps = $props();
	let variableName = $derived(data.variableName ?? "??");

	const uiState = useUIState();
</script>

<div>
	<button
		class="aspect-video h-12 border border-solid rounded-md cursor-grab"
		ondblclick={() => uiState.openEditForm("noContactRelay", { id: id })}
	>
			<label class="absolute -top-5 w-full text-center text-xl" for="text">
				{variableName}
			</label>

			<Handle id="input" class="size-2!" type="target" position={Position.Left} />

			<Handle class="size-2!" type="source" position={Position.Right} />

			<img alt="Component icon" src={ncRelayContactImg} class="size-full" />
	</button>
</div>
