import NOContactForm from "./NOContactForm.svelte";
import NCContactForm from "./NCContactForm.svelte";
import TimerForm from "./TimerForm.svelte";
import CoilForm from "./CoilForm.svelte";
import PushButtonForm from "./PushButtonForm.svelte";

export const formsMap = {
	noContact: NOContactForm,
	ncContact: NCContactForm,
	timer: TimerForm,
	coil: CoilForm,
	pushButton: PushButtonForm,
} as const;

export type FormsMap = typeof formsMap;
export type FormType = keyof FormsMap;
