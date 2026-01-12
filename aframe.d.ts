// FIX: To make A-Frame custom elements compatible with TypeScript's JSX, their types must be declared on the global JSX namespace.
// This file augments the global JSX.IntrinsicElements interface to include A-Frame's custom elements.

declare global {
    namespace JSX {
        interface IntrinsicElements {
            'a-scene': any;
            'a-camera': any;
            'a-entity': any;
            'a-text': any;
        }
    }
}

// Adding an empty export statement converts this file into a module,
// which is a requirement for using `declare global` to augment global types.
export {};
