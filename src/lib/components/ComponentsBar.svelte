<script lang="ts">
	import * as Menubar from "$lib/components/ui/menubar/index.js";
	import { Button } from "$lib/components/ui/button";
	import { useDnD } from "$lib/DnDProvider.svelte";

	const type = useDnD();

	const drag = (event: DragEvent, nodeType: string) => {
		if (!event.dataTransfer) return;

		type.current = nodeType;

		event.dataTransfer.setData("text/plain", nodeType);
		event.dataTransfer.effectAllowed = "move";
	};
</script>

<Menubar.Root>
	<Menubar.Menu>
		<Button
			ondragstart={(evt) => drag(evt, "noContact") }
			class="cursor-grab select-none"
			variant="outline"
			draggable="true"
		>
			Contacto normalmente abierto
		</Button>

		<Button
			ondragstart={(evt) => drag(evt, "ncContact") }
			class="cursor-grab select-none"
			variant="outline"
			draggable="true"
		>
			Contacto normalmente cerrado
		</Button>

		<Button
			ondragstart={(evt) => drag(evt, "coil") }
			class="cursor-grab select-none"
			variant="outline"
			draggable="true"
		>
			Bobina
		</Button>

		<Button
			ondragstart={(evt) => drag(evt, "pushButton") }
			class="cursor-grab select-none"
			variant="outline"
			draggable="true"
		>
			Boton
		</Button>
	</Menubar.Menu>
</Menubar.Root>
