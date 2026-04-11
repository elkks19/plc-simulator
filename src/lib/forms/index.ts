import type { ComponentProps } from "svelte";

import NOContactForm from "./NOContactForm.svelte";
import NCContactForm from "./NCContactForm.svelte";
import TimerForm from "./TimerForm.svelte";

export const formsMap = {
	noContactRelay: NOContactForm,
	ncContactRelay: NCContactForm,
	timer: TimerForm,
} as const;

export type FormsMap = typeof formsMap;
export type FormType = keyof FormsMap;

export type FormProps<T extends FormType> = ComponentProps<FormsMap[T]>;
