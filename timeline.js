import { TlDate } from "./tldate.js";
import { NEvent } from "./nevent.js";

export class Timeline {

    // set_begin(begin_year, begin_month);
    // set_end(end_year, end_month);
    // add_node(node);
    // add_event_to_node(event_name, node, begin_year, begin_month, end_year, end_month, fn, fn_args)

    constructor() {
        this.nodes = [];
        this.events_by_node = {};
    }

    build() {
        let that = this;

        this.build_node_state_matrix();

        that.for_each_node_events(run_node_events);

        function run_node_events(node, events) {
            let current_state = node.initial_state.next;

            while ( current_state ) {
                current_state.sync( current_state.prev );

                let timeline_year = current_state.positioned_at.year;
                let timeline_month = current_state.positioned_at.month;

                for ( let event of events ) {
                    if ( !event.is_within( timeline_year, timeline_month ) ) continue

                    event.apply(current_state);
                }

                current_state = current_state.next;
            }
        }
    }

    build_node_state_matrix() {
        let that = this;

        that.for_each_node(function (node) {
            let prev = node.initial_state;
            // log(prev.value)

            that.for_each_timeline_month(function (timeline_year, timeline_month) {
                // even if a node does not have events at a given month, we need to still be able to query what the state is at that given month

                let new_state = prev.copy();
                new_state.positioned_at = new TlDate(timeline_year, timeline_month);

                new_state.prev = prev;
                prev.next = new_state;
                
                prev = new_state;

                // log(new_state.value)
            });
        });
    }

    for_each_node(callback) {
        for (const node of this.nodes) {
            callback(node);
        }
    }

    for_each_node_events(callback) {
        for (const node of this.nodes) {
            const events = this.events_by_node[node.name] || [];

            callback(node, events);
        }
    }

    for_each_timeline_month(callback) {
            let current_year = this.begin.year;
            let current_month = this.begin.month;

            while(  current_year < this.end.year ||
                    (current_year === this.end.year && current_month <= this.end.month) ) {

            callback(current_year, current_month);

            current_month++;

            if (current_month > 12) {
                current_month = 1;
                current_year++;
            }
        }
    }

    add_node(node) {
        this.nodes.push(node);
    }

    add_event_to_node(event_name, node, begin_year, begin_month, end_year, end_month, fn, fn_args) {
        let event = new NEvent(event_name, fn, fn_args, begin_year, begin_month, end_year, end_month);

        if (!this.events_by_node[node.name]) {
            this.events_by_node[node.name] = [];
        }

        let events = this.events_by_node[node.name];

        events.push(event);
    }

    set_begin(begin_year, begin_month) {
        this.begin = new TlDate(begin_year, begin_month);
    }

    set_end(end_year, end_month) {
        this.end = new TlDate(end_year, end_month);
    }

    toString() {
        const lines = [`active range ${this.begin} .. ${this.end}`];

        let node = this.nodes[0];

        let cur_state = node.initial_state.next;

        while (cur_state) {
            lines.push(`node: ${node.name} state: ${cur_state}`);
            cur_state = cur_state.next;
        }

        return lines.join("\n");
    }
}

function log(msg) {
    console.log(msg);
}