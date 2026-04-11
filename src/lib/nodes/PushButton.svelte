<script lang="ts">
	import { fade } from "svelte/transition";
	import { Position, useSvelteFlow, type NodeProps } from "@xyflow/svelte";
	import { Handle } from "@xyflow/svelte";

	let { id, data, isConnectable }: NodeProps = $props();

	let { updateNodeData } = useSvelteFlow();

	import { onMount } from "svelte";

	let seconds = $state(4); // tiempo inicial
	let visible = $state(true);

	onMount(() => {
		const interval = setInterval(() => {
			if (seconds > 0) {
				seconds -= 1;
			} else {
				clearInterval(interval);
				// visible = false;
			}
		}, 1000);

		return () => clearInterval(interval);
	});

	const DEFAULT_HANDLE_STYLE = "width: 10px; height: 10px; bottom: -5px;";
</script>

{#if visible}
	<div class="text-updater-node" out:fade>
		<div>
			<label for="text">Tiempo restante: {seconds}</label>

			<Handle type="target" position={Position.Left} />
			<Handle type="source" position={Position.Right} />
			<Handle
				id="red"
				type="source"
				position={Position.Bottom}
				style="{DEFAULT_HANDLE_STYLE}; left: 15%; background: red;"
				{isConnectable}
			/>
			<Handle
				id="blue"
				type="source"
				position={Position.Bottom}
				style="{DEFAULT_HANDLE_STYLE}; left: 50%; background: blue;"
				{isConnectable}
			/>
			<Handle
				id="orange"
				type="source"
				position={Position.Bottom}
				style="{DEFAULT_HANDLE_STYLE}; left: 85%; background: orange;"
				{isConnectable}
			/>
		</div>
	</div>
{/if}
