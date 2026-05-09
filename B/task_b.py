"""
Task B: CargoCraft Fleet
========================
Problem: Given total propulsion units n, find the minimum and maximum
possible number of crafts, where Type A uses 4 units and Type B uses 6 units.

Mathematical formulation:
    Find min and max of (a + b) subject to 4a + 6b = n, a >= 0, b >= 0 (integers).

Analysis:
    gcd(4, 6) = 2, so n must be even to have any solution.
    The Frobenius number for {4, 6} is 2 — the largest unreachable even number
    is 2. Therefore solutions exist for all even n >= 4.

Maximising count (minimising units per craft):
    Use as many 4-unit (Type A) crafts as possible.
    - If n % 4 == 0:  max = n // 4
    - If n % 4 == 2:  max = (n - 2) // 4   (one pair of A→B swap covers the +2)

Minimising count (maximising units per craft):
    Use as many 6-unit (Type B) crafts as possible.
    - If n % 6 == 0:  min = n // 6
    - If n % 6 == 2:  min = (n + 4) // 6   (replace one B with two A)
    - If n % 6 == 4:  min = (n + 2) // 6   (replace one B with one A)

Time complexity:  O(1) per test case
Space complexity: O(1)
"""


def solve() -> None:
    t = int(input())
    for _ in range(t):
        n = int(input())

        # Impossible: odd total or too small to be formed by 4 and 6
        if n % 2 != 0 or n < 4:
            print("-1")
            continue

        # ----- Maximum number of crafts -----
        if n % 4 == 0:
            maximum = n // 4
        else:  # n % 4 == 2, n >= 6
            maximum = (n - 2) // 4

        # ----- Minimum number of crafts -----
        if n % 6 == 0:
            minimum = n // 6
        elif n % 6 == 2:
            minimum = (n + 4) // 6
        else:  # n % 6 == 4
            minimum = (n + 2) // 6

        print(f"{minimum} {maximum}")


if __name__ == "__main__":
    solve()
