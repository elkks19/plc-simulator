import {
	type Node,
	type Edge,
	useSvelteFlow
} from '@xyflow/svelte';
import { type FormType } from './forms';
import Sheet from "$lib/components/Sheet.svelte"

export class UIState {
	nodes = $state.raw<Node[]>([
		{ type: "ncContact", id: "1", position: { x: 0, y: 0 }, data: { label: "1" } },
		{ id: "2", position: { x: 0, y: 100 }, data: { label: "2" } },
		{ type: "noContact", id: "4", position: { x: 0, y: 0 }, data: { label: "2" } },
	]);
	edges = $state.raw<Edge[]>([
		{ id: "e1-2", source: "1", target: "2", type: "step" },
	]);

	sheet = $state<Sheet | null>(null);

	openEditForm(type: FormType, node: Node) {
		// TODO: handle this error
		if (!this.sheet) { return }
		this.sheet.open(type, node);
	}

	closeEditForm() {
		// TODO: handle this error
		if (!this.sheet) { return }
		this.sheet.close();
	}

	dropNode(evt: DragEvent) {
		const { screenToFlowPosition } = useSvelteFlow();
		// 		const type = useDnD();
		const position = screenToFlowPosition({
			x: evt.clientX,
			y: evt.clientY,
		});

		const newNode: Node = {
			id: `${Math.random()}`,
			type: "ncContact",
			position,
			data: {},
			origin: [0.5, 0.0],
		} satisfies Node;

		this.nodes = [...this.nodes, newNode];
	}
}

let state: UIState | null = null;
export const useUIState = () => {
	if (!state) {
		state = new UIState();
	}

	return state;
}
