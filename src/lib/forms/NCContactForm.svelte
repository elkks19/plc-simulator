<script lang="ts">
	import * as Field from "$lib/components/ui/field/index.js";
	import { Input } from "$lib/components/ui/input/index.js";
	import { useSvelteFlow, type Node } from "@xyflow/svelte";

	const { updateNodeData } = useSvelteFlow();

	let { node }: { node: Node } = $props();
</script>

<div class="w-full max-w-md">
	<Field.Group>
		<Field.Set>
			<Field.Legend>Contacto normalmente cerrado</Field.Legend>
			<Field.Group>
				<Field.Field>
					<Field.Label for="variable-name">
						Nombre de la variable
					</Field.Label>

					<Input
						id="variable-name"
						value={node.data.variableName}
						oninput={(evt) => {
							updateNodeData(node.id, {
								variableName: evt.currentTarget.value,
							});
						}}
					/>
				</Field.Field>
			</Field.Group>
		</Field.Set>
	</Field.Group>
</div>
