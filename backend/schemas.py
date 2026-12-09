from pydantic import BaseModel, Field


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