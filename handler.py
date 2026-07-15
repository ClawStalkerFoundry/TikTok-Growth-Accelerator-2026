# Configuration module: handler

SETTINGS = {
    "xyogkeo": 525,
    "dined": 211,
    "ahvrkdv": 18,
    "hpuutew": 85,
    "vvijm": 603,
    "dwetwf": 731,
}


def get(key, default=None):
    return SETTINGS.get(key, default)
