import { type Node, type Edge } from '@xyflow/svelte';

export class UIState {
	nodes = $state.raw<Node[]>([
		{ type: "noContact", id: "1", position: { x: 0, y: 0 }, data: { label: "1" } },
		{ id: "2", position: { x: 0, y: 100 }, data: { label: "2" } },
		{ type: "positivePower", id: "3", position: { x: 0, y: 0 }, data: { label: "1" } },
	]);
	edges= $state.raw<Edge[]>([
		{ id: "e1-2", source: "1", target: "2", type: "step" },
	]);
}

let state: UIState | null = null;
export const useUIState = () => {
	if (!state) {
		state = new UIState();
	}

	return state;
}
