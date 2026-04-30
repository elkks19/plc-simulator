import {
	type Node,
	type Edge,
} from '@xyflow/svelte';
import { type FormType } from './forms';
import Sheet from "$lib/components/Sheet.svelte"

export class UIState {
	nodes = $state.raw<Node[]>([
		{ type: "ncContact", id: "1", position: { x: 0, y: 0 }, data: { label: "1" } },
		{ type: "noContact", id: "2", position: { x: 80, y: 0 }, data: { label: "2" } },
	]);

	edges = $state.raw<Edge[]>([
		{ id: "e1-2", source: "1", target: "2" },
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
}

let state: UIState | null = null;
export const useUIState = () => {
	if (!state) {
		state = new UIState();
	}

	return state;
}
