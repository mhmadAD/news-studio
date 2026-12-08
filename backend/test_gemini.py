from llm_service import generate_text

try:
    result = generate_text(
        "اكتب جملة قصيرة باللغة العربية عن الذكاء الاصطناعي."
    )

    print("Gemini connection successful!")
    print("Response:", result)

except Exception as error:
    print("Gemini connection failed!")
    print("Error:", error)