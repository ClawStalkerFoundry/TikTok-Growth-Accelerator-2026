// Config module: service

const SETTINGS = {
    jvjkgv: 39,
    ecklqt: 475,
    qmte: 350,
};

function get(key, fallback) {
    return key in SETTINGS ? SETTINGS[key] : fallback;
}

module.exports = { SETTINGS, get };
