<script lang="ts">
	import {
		Background,
		BackgroundVariant,
		SvelteFlow,
		Controls,
		useSvelteFlow,
		type Node,
	} from "@xyflow/svelte";
	import { type FormType } from "$lib/forms";
	import { useUIState } from "$lib/UIState.svelte";

	import {
		Battery,
		DCPowerSupply,
		NCContact,
		NOContact,
		PushButton,
		Timer,
		Coil,
	} from "$lib/nodes";
	import { useDnD } from "$lib/DnDProvider.svelte";
	import { useSimulationState } from "$lib/SimulationState.svelte";
	import { toast } from "svelte-sonner";

	const uiState = useUIState();
	const simulationState = useSimulationState();

	const type = useDnD();
	const { screenToFlowPosition } = useSvelteFlow();

	const ondrop = (evt: DragEvent) => {
		evt.preventDefault();
		if (!type.current) return;

		const position = screenToFlowPosition({
			x: evt.clientX,
			y: evt.clientY,
		});

		const newNode: Node = {
			id: `${Math.random()}`,
			type: type.current,
			position,
			data: {},
			origin: [0.5, 0.0],
		} satisfies Node;

		uiState.nodes = [...uiState.nodes, newNode];
	};

	const ondragover = (event: DragEvent) => {
		event.preventDefault();
		if (event.dataTransfer) {
			event.dataTransfer.dropEffect = "move";
		}
	};

	const onnodeclick = (evt: { node: Node }) => {
		if (simulationState.running) {
			toast.warning(
				"Debe detener la simulación para poder editar los nodos",
			);
			return;
		}

		const node = evt.node;
		uiState.openEditForm(node.type as FormType, node);
	};

	const onconnect = () => {
		simulationState.topoSort();
	}

	const nodeTypes = {
		battery: Battery,
		dcPowerSupply: DCPowerSupply,
		ncContact: NCContact,
		noContact: NOContact,
		pushButton: PushButton,
		timer: Timer,
		coil: Coil,
	};

	const defaultEdgeOptions = {
		type: "smoothstep",
	};
</script>

<SvelteFlow
	bind:nodes={uiState.nodes}
	bind:edges={uiState.edges}
	{nodeTypes}
	{defaultEdgeOptions}
	{ondrop}
	{ondragover}
	{onnodeclick}
	{onconnect}
>
	<Background variant={BackgroundVariant.Dots} />
	<Controls />
</SvelteFlow>
