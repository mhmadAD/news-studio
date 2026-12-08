from pathlib import Path

PROMPTS_DIR = Path(__file__).resolve().parent / "prompts"


def load_prompt(filename: str, article: str) -> str:
    prompt_path = PROMPTS_DIR / filename

    prompt = prompt_path.read_text(encoding="utf-8")

    return prompt.replace("{article}", article)