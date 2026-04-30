<script lang="ts">
	import * as Field from "$lib/components/ui/field/index.js";
	import { Input } from "$lib/components/ui/input/index.js";
	import { Checkbox } from "$lib/components/ui/checkbox";
	import { useSvelteFlow, type Node } from "@xyflow/svelte";

	const { updateNodeData } = useSvelteFlow();

	let { node }: { node: Node } = $props();
</script>

<div class="w-full max-w-md">
	<Field.Group>
		<Field.Set>
			<Field.Legend>Contacto normalmente abierto</Field.Legend>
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

			<Field.Group>
				<Field.Field>
					<Field.Label for="energized">
						Energizado
					</Field.Label>

					<Checkbox
						id="energized"
						checked={node.data.energized as boolean}
						onCheckedChange={(checked) => {
							updateNodeData(node.id, {
								energized: checked,
							});
						}}
					/>
				</Field.Field>
			</Field.Group>
		</Field.Set>
	</Field.Group>
</div>
