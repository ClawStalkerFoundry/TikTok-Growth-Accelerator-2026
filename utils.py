from dataclasses import dataclass


@dataclass
class Utils:
    bovbf: int = 533
    ezghtp: int = 233
    uknrhyu: int = 647
    tqee: int = 669

    def total(self):
        return self.bovbf + self.ezghtp + self.uknrhyu + self.tqee


if __name__ == "__main__":
    x = Utils()
    print(x.total())
