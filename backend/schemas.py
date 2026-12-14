from pydantic import BaseModel, Field, ConfigDict, model_validator
from typing import Literal


# Strict schema for Groq Structured Outputs

class StrictResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")


# Summary Response

class SummaryResponse(StrictResponse):
    summary: str = Field(min_length=1)


# Headlines Response

class HeadlinesResponse(StrictResponse):
    headlines: list[str] = Field(
        min_length=3,
        max_length=3
    )


# Social Media Response

class SocialResponse(StrictResponse):
    facebook: str = Field(min_length=1)
    x: str = Field(min_length=1)
    instagram: str = Field(min_length=1)


# Edit Response

class EditResponse(StrictResponse):
    edited_text: str = Field(min_length=1)


# Check Response

class RuleCheck(StrictResponse):
    rule_id: Literal["R1", "R2", "R3", "R4", "R5"]
    status: Literal["pass", "fail"]
    reason: str = Field(min_length=1)


class CheckResponse(StrictResponse):
    results: list[RuleCheck] = Field(min_length=5, max_length=5)

    @model_validator(mode="after")
    def validate_rule_ids(self):
        expected_ids = {"R1", "R2", "R3", "R4", "R5"}
        actual_ids = {result.rule_id for result in self.results}

        if actual_ids != expected_ids:
            raise ValueError("Each rule must appear exactly once.")

        return self


# ML Classification Response

class ClassificationResponse(BaseModel):
    category: str
    probabilities: dict[str, float]