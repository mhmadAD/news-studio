import httpx

payload = {
    "title": "News Studio",
    "body": "This is a test article.",
    "userId": 1
}

try:
    response = httpx.post(
        "https://jsonplaceholder.typicode.com/posts",
        json=payload,
        timeout=15
    )

    response.raise_for_status()

    print("Status Code:", response.status_code)
    print("Response:", response.json())

except httpx.RequestError as exc:
    print("Error Type:", type(exc).__name__)
    print("Error:", str(exc))

except httpx.HTTPStatusError as exc:
    print("HTTP Error:", exc.response.status_code)