import { Node, NodeState } from "./node.js";
import { Timeline } from "./timeline.js";
import { plugins } from "./plugins.js";

var app_state = {
    user_max_age: 1,
    user_birth_year: 1970,
};

var timeline = new Timeline(1970, 1,
    1971, 12);

    try {
        // scenario_taxes()
        scenario_6();
        // scenario_5();
        // scenario_4_5();
        // scenario_4();
        // scenario_3();
        // scenario_2();
        // scenario_1();
    } catch (error) {
        console.error('Error occurred:', error);
    }

function scenario_taxes() {
    var bag = new Node('bag', new NodeState(/*value*/ 100, /*gains*/ 0));

    timeline.add_node(bag);

    timeline.add_event_to_node('stock', bag, 1970, 1, 1971, 9, plugins.fn_plugin__stock, { rate: 1.01 });
    timeline.add_event_to_node('simple', bag, 1970, 1, 1971, 9, plugins.fn_plugin__simple_increase, { delta: 10 });
    timeline.add_event_to_node('taxes', bag, 1970, 1, 1971, 9, plugins.fn_plugin__taxes, { tax_rate: 0.50 });

    timeline.build();

    console.log('timeline: ' + timeline);
}

function scenario_6() {
    var bag = new Node('bag', new NodeState(/*value*/ 10, /*gains*/ 0));

    timeline.add_node(bag);

    // timeline.add_event_to_node('simple', bag, 1970, 4, 1970, 9, plugins.fn_plugin__simple_increase, { delta: 10 });
    timeline.add_event_to_node('stock', bag, 1970, 4, 1971, 9, plugins.fn_plugin__stock, { rate: 1.01 });
    timeline.add_event_to_node('simple', bag, 1970, 4, 1970, 9, plugins.fn_plugin__simple_increase, { delta: 10 });

    timeline.build();

    console.log('timeline: ' + timeline);
}

function scenario_5() {
    var bag = new Node('bag', new NodeState(/*value*/ 10, /*gains*/ 0));

    timeline.add_node(bag);

    timeline.add_event_to_node('growth', bag, 1970, 3, 1970, 12, plugins.fn_plugin__growth_increase, { rate: 1.01 });
    timeline.add_event_to_node('simple', bag, 1970, 9, 1971, 5, plugins.fn_plugin__simple_increase, { delta: 1 });

    timeline.build();

    console.log('timeline: ' + timeline);
}

function scenario_4_5() {
    var bag = new Node('bag', new NodeState(/*value*/ 10, /*gains*/ 0));

    timeline.add_node(bag);

    timeline.add_event_to_node('simple 2', bag, 1970, 2, 1970, 5, plugins.fn_plugin__simple_increase, { delta: 1 });
    timeline.add_event_to_node('simple 1', bag, 1970, 2, 1970, 5, plugins.fn_plugin__simple_increase, { delta: 1 });

    timeline.build();

    console.log('timeline: ' + timeline);
}


function scenario_4() {
    var bag = new Node('bag', new NodeState(/*value*/ 10, /*gains*/ 0));

    timeline.add_node(bag);

    timeline.add_event_to_node('simple 2', bag, 1970, 9, 1971, 3, plugins.fn_plugin__simple_increase, { delta: 1 });
    timeline.add_event_to_node('simple 1', bag, 1970, 2, 1970, 5, plugins.fn_plugin__simple_increase, { delta: 1 });

    timeline.build();

    console.log('timeline: ' + timeline);
}

function scenario_3() {
    var bag = new Node('bag', new NodeState(/*value*/ 10, /*gains*/ 0));

    timeline.add_node(bag);

    timeline.add_event_to_node('growth', bag, 1970, 4, 1971, 3, plugins.fn_plugin__growth_increase, { rate: 1.01 });

    timeline.build();

    console.log('timeline: ' + timeline);
}

function scenario_2() {
    var bag = new Node('bag', new NodeState(/*value*/ 0, /*gains*/ 0));

    timeline.add_node(bag);

    timeline.add_event_to_node('simple', bag, 1970, 4, 1971, 3, plugins.fn_plugin__simple_increase, { delta: 1 });

    timeline.build();

    console.log('timeline: ' + timeline);
}

function scenario_1() {
    var bag = new Node('bag', new NodeState(/*value*/ 10, /*gains*/ 0));

    timeline.add_node(bag);

    timeline.build();

    console.log('timeline: ' + timeline);
}

