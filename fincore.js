import { Node, NodeState } from "./node.js";
import { Timeline } from "./timeline.js";
import { TlDate } from "./tldate.js";

var g_timeline;

function add_node(
    node_name, 
    initial_value, initial_gains, 
    position_year, position_month) {

    let initial_state = new NodeState(initial_value, initial_gains);
    initial_state.positioned_at = new TlDate(position_year, position_month);

    let node = new Node(node_name, initial_state);

    g_timeline.add_node( node );
}

function new_timeline(timeline_begin_year, timeline_begin_month, timeline_end_year, timeline_end_month) {
    g_timeline = new Timeline();
    g_timeline.set_begin(timeline_begin_year, timeline_begin_month);
    g_timeline.set_end(timeline_end_year, timeline_end_month);
}

function get_timeline() {
    return g_timeline;
}

export const fincore = {
    new_timeline,
    add_node,
    get_timeline,
}