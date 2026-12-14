from google import genai
from google.genai import types

from pydantic import BaseModel
from typing import TypeVar

from config import LLM_API_KEY, LLM_MODEL, LLM_TIMEOUT


T = TypeVar("T", bound=BaseModel)


class LLMError(Exception):
    pass


# Create Gemini client

def get_client():

    if not LLM_API_KEY:
        raise LLMError(
            "LLM_API_KEY is missing. Check your .env file."
        )

    return genai.Client(
        api_key=LLM_API_KEY,
        http_options=types.HttpOptions(
            timeout=LLM_TIMEOUT * 1000
        )
    )


# Generate plain text

def generate_text(prompt: str) -> str:

    if not prompt.strip():
        raise LLMError("The prompt is empty.")

    try:
        with get_client() as client:

            response = client.models.generate_content(
                model=LLM_MODEL,
                contents=prompt
            )

        content = response.text

        if not content:
            raise LLMError(
                "Gemini returned an empty response."
            )

        return content

    except LLMError:
        raise

    except Exception as error:

        print(f"Gemini text error: {error}", flush=True)

        raise LLMError(
            f"Gemini request failed: "
            f"{type(error).__name__}: {error}"
        ) from error


# Generate structured JSON

def generate_structured(
    prompt: str,
    schema: type[T]
) -> T:

    if not prompt.strip():
        raise LLMError("The prompt is empty.")

    try:
        with get_client() as client:

            response = client.models.generate_content(
                model=LLM_MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_json_schema=schema.model_json_schema()
                )
            )

        content = response.text

        if not content:
            raise LLMError(
                "Gemini returned an empty response."
            )

        return schema.model_validate_json(content)

    except LLMError:
        raise

    except Exception as error:

        print(f"Gemini structured error: {error}", flush=True)

        raise LLMError(
            f"Gemini structured request failed: "
            f"{type(error).__name__}: {error}"
        ) from error