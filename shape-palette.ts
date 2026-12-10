
export interface CanvasAction {
    id: string;
    name: string;
}


export class SelectedActionChangedEvent extends Event {
    public readonly selectedAction: CanvasAction | null;

    constructor(selectedAction: CanvasAction | null) {
        super("selectedActionChanged");
        this.selectedAction = selectedAction;
    }
}


export interface PaletteListener {
    selectedActionChanged(event: SelectedActionChangedEvent): void;
}

export class PaletteComponent {

    private paletteElement: HTMLElement;

    private _selectedAction: CanvasAction | null = null;

    private _listeners: PaletteListener[] = [];

    constructor(
        paletteElement: HTMLElement,
        actions: CanvasAction[]
    ) {
        this.paletteElement = paletteElement;

        this.createPalette(actions);
    }

    get selectedAction(): CanvasAction | null {
        return this._selectedAction;
    }


    set selectedAction(action: CanvasAction | null) {
        this._selectedAction = action;

        this.fireSelectedActionChangedEvent(
            new SelectedActionChangedEvent(this.selectedAction)
        );
    }

    
    private createPalette(actions: CanvasAction[]): void {

        this.paletteElement.innerHTML = "";

        actions.forEach(action => {

          
            if (action.id === "color") {

                const input = document.createElement("input");

                input.type = "color";
                input.id = action.id;
                input.name = action.name;

                input.addEventListener("change", () => {
                    this.selectedAction = action;
                });

                this.paletteElement.appendChild(input);

            } else {

        
                const button = document.createElement("button");

                button.id = action.id;
                button.name = action.name;
                button.textContent = action.name;
                button.type = "button";

                button.addEventListener("click", () => {
                    this.selectedAction = action;
                });

                this.paletteElement.appendChild(button);
            }
        });
    }

    addListener(listener: PaletteListener): void {
        if (!this._listeners.includes(listener)) {
            this._listeners.push(listener);
        }
    }

    removeListener(listener: PaletteListener): void {
        this._listeners = this._listeners.filter(
            item => item !== listener
        );
    }

  
    private fireSelectedActionChangedEvent(
        event: SelectedActionChangedEvent
    ): void {

        this._listeners.forEach(listener => {
            listener.selectedActionChanged(event);
        });
    }
}
