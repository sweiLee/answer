"""
Task A: Mystic Waves
====================
Problem: Given x and n, compute the sum of an alternating sequence
of length n: x, -x, x, -x, ...

Observations:
- If n is even, the sum is 0 (pairs of x + (-x) cancel out).
- If n is odd, the sum is x (one unpaired x remains at the end).

Time complexity:  O(1) per test case
Space complexity: O(1)
"""


def solve() -> None:
    t = int(input())
    for _ in range(t):
        x_str, n_str = input().split()
        x = int(x_str)
        n = int(n_str)

        if n % 2 == 0:
            print(0)
        else:
            print(x)


if __name__ == "__main__":
    solve()
