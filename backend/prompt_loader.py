import re
from pathlib import Path
from policy_loader import load_policy

PROMPTS_DIR = Path(__file__).resolve().parent / "prompts"


def load_prompt(
    filename: str,
    article: str,
    original_article: str = ""
) -> str:

    prompt_path = PROMPTS_DIR / filename
    prompt = prompt_path.read_text(encoding="utf-8")

    replacements = {
        "article": article,
        "original_article": original_article
    }

    if "{policy}" in prompt:
        replacements["policy"] = load_policy()

    return re.sub(
        r"\{(policy|original_article|article)\}",
        lambda match: replacements[match.group(1)],
        prompt
    )