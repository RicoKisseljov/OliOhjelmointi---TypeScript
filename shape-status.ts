
import { PaletteListener, SelectedActionChangedEvent } from "./shape-palette";

export class StatusBar implements PaletteListener {

    private _statusElement: HTMLElement;

    constructor(statusElement: HTMLElement) {
        this._statusElement = statusElement;
    }

    selectedActionChanged(e: SelectedActionChangedEvent): void {
        this._statusElement.innerHTML = e.action.status;
    }
}
