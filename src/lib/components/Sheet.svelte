<script lang="ts">
	import * as Sheet from "$lib/components/ui/sheet/index.js";
	import { formsMap, type FormType, type FormsMap } from "$lib/forms";
	import type { Node } from "@xyflow/svelte";

	let isOpen = $state(false);

	let Form = $state<FormsMap[FormType] | null>(null);
	let node = $state<Node | null>(null);
	export function open(type: FormType, n: Node) {
		Form = formsMap[type];
		node = n;

		if (!n) return;

		isOpen = true;
	}

	export function close() {
		isOpen = false;
		Form = null;
		node = null;
	}
</script>

<Sheet.Root bind:open={isOpen}>
	<Sheet.Content side="right">
		<Sheet.Header>
			<Sheet.Title>Configuración</Sheet.Title>
		</Sheet.Header>

		{#if Form && node}
			<Form {node} />
		{/if}
	</Sheet.Content>
</Sheet.Root>
