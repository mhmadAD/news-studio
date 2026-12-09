#script

import json
import httpx
from pathlib import Path

TEST_CASES_PATH = Path(__file__).resolve().parent / "test_cases.json"
API_URL = "http://127.0.0.1:8000/ai/check"

# Load test cases
with TEST_CASES_PATH.open("r", encoding="utf-8") as file:
    test_cases = json.load(file)

print(f"Loaded {len(test_cases)} test cases.")

# Initialize counters
correct = 0
incorrect = 0
failed_requests = 0
detected_violations = 0
expected_violations = 0

# Evaluate all test cases
for test_case in test_cases:

    print(f"\nTest Case: {test_case['id']}")
    print(test_case["description"])

    expected_results = test_case["expected"]

    expected_violations += sum(
        status == "fail"
        for status in expected_results.values()
    )

    payload = {
        "original_article": test_case["original_article"],
        "article": test_case["article"]
    }

    try:
        response = httpx.post(
            API_URL,
            json=payload,
            timeout=150.0
        )

        response.raise_for_status()
        actual_results = response.json()

    except httpx.HTTPError as error:
        failed_requests += 1
        print(f"Request failed: {error}")
        continue

    # Compare actual and expected results
    for result in actual_results["results"]:

        rule_id = result["rule_id"]
        actual = result["status"]
        expected = expected_results[rule_id]

        if actual == expected:
            correct += 1
            match = "Correct"
        else:
            incorrect += 1
            match = "Incorrect"

        if expected == "fail" and actual == "fail":
            detected_violations += 1

        print(
            f"{rule_id}: Expected={expected}, "
            f"Actual={actual}, {match}"
        )

        if actual != expected:
            print(f"Reason: {result['reason']}")

# Calculate accuracy
total = correct + incorrect
accuracy = (correct / total) * 100 if total else 0

# Calculate violation detection rate
detection_rate = (
    detected_violations / expected_violations
) * 100 if expected_violations else 0

# Display final results
print("\n--- Evaluation Results ---")
print(f"Test cases: {len(test_cases)}")
print(f"Evaluated rules: {total}")
print(f"Correct: {correct}")
print(f"Incorrect: {incorrect}")
print(f"Failed requests: {failed_requests}")
print(f"Accuracy: {accuracy:.2f}%")
print(f"Expected violations: {expected_violations}")
print(f"Detected violations: {detected_violations}")
print(f"Violation detection rate: {detection_rate:.2f}%")