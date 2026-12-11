from pydantic import BaseModel, Field, model_validator
from typing import Literal

# Summary Response

class SummaryResponse(BaseModel):
    summary: str = Field(min_length=1)


# Headlines Response

class HeadlinesResponse(BaseModel):
    headlines: list[str] = Field(
        min_length=3,
        max_length=3
    )


# Social Media Response

class SocialResponse(BaseModel):
    facebook: str = Field(min_length=1)
    x: str = Field(min_length=1)
    instagram: str = Field(min_length=1)

# Edit Response

class EditResponse(BaseModel):
    edited_text: str = Field(min_length=1)

# Check Response

class RuleCheck(BaseModel):
    rule_id: Literal["R1", "R2", "R3", "R4", "R5"]
    status: Literal["pass", "fail"]
    reason: str = Field(min_length=1)





class CheckResponse(BaseModel):
    results: list[RuleCheck] = Field(min_length=5, max_length=5)

    @model_validator(mode="after")
    def validate_rule_ids(self):
        expected_ids = {"R1", "R2", "R3", "R4", "R5"}
        actual_ids = {result.rule_id for result in self.results}

        if actual_ids != expected_ids:
            raise ValueError("Each rule must appear exactly once.")

        return self

class ClassificationResponse(BaseModel):
    category: str
    probabilities: dict[str, float]