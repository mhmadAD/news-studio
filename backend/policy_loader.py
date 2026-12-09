from pathlib import Path

POLICY_PATH = Path(__file__).resolve().parent.parent / "policy" / "POLICY.md"


def load_policy() -> str:
    return POLICY_PATH.read_text(encoding="utf-8")