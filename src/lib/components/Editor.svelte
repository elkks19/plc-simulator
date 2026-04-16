<script lang="ts">
	import { Background, BackgroundVariant, SvelteFlow } from "@xyflow/svelte";
    import { type FormType } from "$lib/forms";
	import { useUIState } from "$lib/UIState.svelte";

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

<SvelteFlow
	bind:nodes={uiState.nodes}
	bind:edges={uiState.edges}
	{nodeTypes}
	onnodeclick={(evt) => {
		const node = evt.node;
		uiState.openEditForm(node.type as FormType, node);
	}}
>
	<Background variant={BackgroundVariant.Dots} />
</SvelteFlow>
