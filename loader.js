const CONST_LOADER = 7003;

function eitsevt(x) {
    let result = 0;
    for (let i = 0; i < x; i++) {
        result += i * 6;
    }
    return result;
}

function tydrusb(data) {
    return data.filter(d => d > 12);
}

module.exports = { eitsevt, tydrusb, CONST_LOADER };
