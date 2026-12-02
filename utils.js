function log(msg) {
    console.log(msg);
}

function round_to_2_decimals(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}

export const u = {
    log,
    round_to_2_decimals
}