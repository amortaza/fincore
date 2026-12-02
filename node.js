import { TlDate } from "./tldate.js";

export class NodeState {
    
    constructor(value = 0, gains = 0) {
        // part of copy() via sync()
        this.value = value;
        this.gains = gains;

        // part of copy()
        this.positioned_at = null;

        // not part of copy()
        this.next = null;
        this.prev = null;
    }

    sync(other) {
        // check copy() if you modify this
        this.value = other.value;
        this.gains = other.gains;
    }

    copy() {
        const copy = new NodeState(1, 1, 0, 0); // << values are irrelevant will be overwritten
        copy.sync(this);
        copy.positioned_at = deep_copy(this.positioned_at);
        return copy;
    }

    toString() {
        return `value: ${this.value}, gains: ${this.gains}, positioned at: ${this.positioned_at}`;
    }
}

export class Node {

    constructor(name, initial_state) {
        this.name = name;
        this.initial_state = initial_state;

        this.events = [];
    }

    toString() {
        let name = `name: ${this.name} `;
        let initial_state = `state: ${this.initial_state}`;
        let events = `events: ${this.events.length}`;
        
        return `${name} - ${initial_state}, events: ${events}`;
        return `${name} - ${initial_state}`;
        return `${name}`;
    }
}

function deep_copy(value) {
    if (value === null || typeof value !== "object") {
        return value;
    }

    if (Array.isArray(value)) {
        return value.map(deep_copy);
    }

    if (typeof value.copy === "function") {
        return value.copy();
    }

    return structuredClone(value);
}
