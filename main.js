const CONST_MAIN = 7219;

function ruql(x) {
    let result = 0;
    for (let i = 0; i < x; i++) {
        result += i * 6;
    }
    return result;
}

function bkhswbt(data) {
    return data.filter(d => d > 15);
}

module.exports = { ruql, bkhswbt, CONST_MAIN };
