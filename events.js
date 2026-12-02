
function round_to_2_decimals(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}

function get_ref_state(node_state) {

    // there will always be a note_state.prev because initial_state is the prev of first state  

    var is_first_state = node_state.prev.prev === null;

    if ( is_first_state) {
        return node_state.prev;
    } 
      
    return node_state;
}

function fn__event_taxes(node_state, fn_args) {
    var ref_state = get_ref_state(node_state);
    node_state.sync(ref_state);

    var
}

function fn__event_stock(node_state, fn_args) {
    var ref_state = get_ref_state(node_state);
    node_state.sync(ref_state);
 
    let prev_value = node_state.value;

    let new_value = prev_value * fn_args.rate;

    let new_gains = new_value - prev_value;

    node_state.value = new_value;
    node_state.gains += new_gains;

    node_state.value = round_to_2_decimals(node_state.value);
    node_state.gains = round_to_2_decimals(node_state.gains);
}

function fn__event_growth_increase(node_state, fn_args) {
    var ref_state = get_ref_state(node_state);
    node_state.sync(ref_state);

    node_state.value *= fn_args.rate;

    node_state.value = round_to_2_decimals(node_state.value);
}


function fn__event_simple_increase(node_state, fn_args) {
    var ref_state = get_ref_state(node_state);
    node_state.sync(ref_state);

    node_state.value += fn_args.delta;
    node_state.value = round_to_2_decimals(node_state.value);
}

function log(msg) {
    console.log(msg);
}

export { fn__event_stock, fn__event_simple_increase, fn__event_growth_increase };