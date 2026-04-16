export class SimulationState {
	running = $state(false);

	constructor() {
		$effect(() => {
			console.log('running', this.running);
		})
	}
}

let state: SimulationState | null = null;
export const useSimulationState = () => {
	if (!state) {
		state = new SimulationState();
	}
	return state;
}
