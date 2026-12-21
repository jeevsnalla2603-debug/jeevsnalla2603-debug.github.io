"""Illustrative rule for synthetic evidence. Run with python validation.py."""
def validate(expected, observed, healthy=True):
    if not healthy:
        return "service_error"
    if observed is None:
        return "needs_review"
    return "pass" if expected == observed else "fail"

if __name__ == "__main__":
    for value, healthy, result in [(4, True, "pass"), (3, True, "fail"),
                                    (None, True, "needs_review"), (4, False, "service_error")]:
        assert validate(4, value, healthy) == result
    print("4 tests passed")
