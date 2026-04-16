<script lang="ts">
	import * as Menubar from "$lib/components/ui/menubar/index.js";
	import { useDnD } from "$lib/DnDProvider.svelte";

	let bookmarks = $state(false);
	let fullUrls = $state(true);
	let profileRadioValue = $state("benoit");

	const type = useDnD();

	const drag = (event: DragEvent, nodeType: string) => {
		if (!event.dataTransfer) {
			return null;
		}

		type.current = nodeType;

		event.dataTransfer.effectAllowed = "move";
	};
</script>

<Menubar.Root>
	<Menubar.Menu>
		<Menubar.Trigger ondragstart={(evt) => drag(evt, "noContact") }>
			Contacto normalmente abierto
		</Menubar.Trigger>
		<Menubar.Trigger ondragstart={(evt) => drag(evt, "ncContact") }>
			Contacto normalmente cerrado
		</Menubar.Trigger>
	</Menubar.Menu>
	<Menubar.Menu>
		<Menubar.Trigger>Edit</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.Item>
				Undo <Menubar.Shortcut>⌘Z</Menubar.Shortcut>
			</Menubar.Item>
			<Menubar.Item>
				Redo <Menubar.Shortcut>⇧⌘Z</Menubar.Shortcut>
			</Menubar.Item>
			<Menubar.Separator />
			<Menubar.Sub>
				<Menubar.SubTrigger>Find</Menubar.SubTrigger>
				<Menubar.SubContent>
					<Menubar.Item>Search the web</Menubar.Item>
					<Menubar.Separator />
					<Menubar.Item>Find...</Menubar.Item>
					<Menubar.Item>Find Next</Menubar.Item>
					<Menubar.Item>Find Previous</Menubar.Item>
				</Menubar.SubContent>
			</Menubar.Sub>
			<Menubar.Separator />
			<Menubar.Item>Cut</Menubar.Item>
			<Menubar.Item>Copy</Menubar.Item>
			<Menubar.Item>Paste</Menubar.Item>
		</Menubar.Content>
	</Menubar.Menu>
	<Menubar.Menu>
		<Menubar.Trigger>View</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.CheckboxItem bind:checked={bookmarks}
				>Always Show Bookmarks Bar</Menubar.CheckboxItem
			>
			<Menubar.CheckboxItem bind:checked={fullUrls}>
				Always Show Full URLs
			</Menubar.CheckboxItem>
			<Menubar.Separator />
			<Menubar.Item inset>
				Reload <Menubar.Shortcut>⌘R</Menubar.Shortcut>
			</Menubar.Item>
			<Menubar.Item inset>
				Force Reload <Menubar.Shortcut>⇧⌘R</Menubar.Shortcut>
			</Menubar.Item>
			<Menubar.Separator />
			<Menubar.Item inset>Toggle Fullscreen</Menubar.Item>
			<Menubar.Separator />
			<Menubar.Item inset>Hide Sidebar</Menubar.Item>
		</Menubar.Content>
	</Menubar.Menu>
	<Menubar.Menu>
		<Menubar.Trigger>Profiles</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.RadioGroup bind:value={profileRadioValue}>
				<Menubar.RadioItem value="andy">Andy</Menubar.RadioItem>
				<Menubar.RadioItem value="benoit">Benoit</Menubar.RadioItem>
				<Menubar.RadioItem value="Luis">Luis</Menubar.RadioItem>
			</Menubar.RadioGroup>
			<Menubar.Separator />
			<Menubar.Item inset>Edit...</Menubar.Item>
			<Menubar.Separator />
			<Menubar.Item inset>Add Profile...</Menubar.Item>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>

<!-- <aside> -->
<!--   <div class="label">You can drag these nodes to the pane below.</div> -->
<!--   <div class="nodes-container"> -->
<!--     <div -->
<!--       class="input-node node" -->
<!--       on:dragstart={(event) => onDragStart(event, 'input')} -->
<!--       draggable={true} -->
<!--     > -->
<!--       Input Node -->
<!--     </div> -->
<!--     <div -->
<!--       class="default-node node" -->
<!--       on:dragstart={(event) => onDragStart(event, 'default')} -->
<!--       draggable={true} -->
<!--     > -->
<!--       Default Node -->
<!--     </div> -->
<!--     <div -->
<!--       class="output-node node" -->
<!--       on:dragstart={(event) => onDragStart(event, 'output')} -->
<!--       draggable={true} -->
<!--     > -->
<!--       Output Node -->
<!--     </div> -->
<!--   </div> -->
<!-- </aside> -->

<!-- <style> -->
<!--   aside { -->
<!--     width: 100%; -->
<!--     background: #fff; -->
<!--     font-size: 12px; -->
<!--     display: flex; -->
<!--     flex-direction: column; -->
<!--     justify-content: center; -->
<!--     align-items: center; -->
<!--   } -->

<!--   .label { -->
<!--     margin: 1rem 0; -->
<!--     font-size: 0.9rem; -->
<!--   } -->

<!--   .nodes-container { -->
<!--     display: flex; -->
<!--     align-items: center; -->
<!--     justify-content: center; -->
<!--   } -->

<!--   .node { -->
<!--     margin: 0.5rem; -->
<!--     border: 1px solid #111; -->
<!--     padding: 0.5rem 1rem; -->
<!--     font-weight: 700; -->
<!--     border-radius: 5px; -->
<!--     cursor: grab; -->
<!--   } -->
<!-- </style> -->
