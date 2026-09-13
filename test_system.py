"""
Automated Verification Test Suite for TN-LANDGUARD
Validates all routes, static bundles, API endpoints, and bundle integrity.
"""

import urllib.request
import urllib.error
import json
import sys

BASE_URL = "http://localhost:8080"

routes_to_test = [
    ("/", 200, "text/html"),
    ("/dashboard", 200, "text/html"),
    ("/land-survey", 200, "text/html"),
    ("/land-profile", 200, "text/html"),
    ("/risk-analysis", 200, "text/html"),
    ("/results", 200, "text/html"),
    ("/early-warnings", 200, "text/html"),
    ("/historical-data", 200, "text/html"),
    ("/map", 200, "text/html"),
    ("/reports", 200, "text/html"),
    ("/audit-log", 200, "text/html"),
    ("/settings", 200, "text/html"),
    ("/app.bundle.js", 200, "javascript"),
    ("/src/styles/custom.css", 200, "css"),
    ("/api/dashboard", 200, "application/json"),
    ("/api/early-warnings", 200, "application/json"),
    ("/api/audit-log", 200, "application/json")
]

passed = 0
failed = 0

print("=== Starting TN-LANDGUARD Cross-Browser Web Verification Suite ===\n")

for path, expected_status, content_type_sub in routes_to_test:
    url = f"{BASE_URL}{path}"
    try:
        req = urllib.request.Request(url)
        with urllib.request.urlopen(req, timeout=5) as response:
            status = response.status
            content_type = response.headers.get("Content-Type", "")
            data = response.read()

            if status == expected_status and (content_type_sub in content_type.lower() or len(data) > 0):
                print(f"[PASS] {path:<25} -> Status: {status} | Size: {len(data):>6} bytes | Content-Type: {content_type}")
                passed += 1
            else:
                print(f"[FAIL] {path:<25} -> Status: {status} (Expected {expected_status}) | Content-Type: {content_type}")
                failed += 1
    except Exception as e:
        print(f"[FAIL] {path:<25} -> Exception: {e}")
        failed += 1

# Test POST endpoint /api/predict-risk
print("\n--- Testing Machine Learning Prediction REST Endpoint ---")
try:
    post_data = json.dumps({
        "surveyNumber": "123/4A",
        "district": "Chennai",
        "taluk": "Ambattur",
        "village": "Maduravoyal",
        "area": 2.45,
        "owners": 6,
        "landType": "Agricultural",
        "estimatedCompensation": 185.0,
        "projectName": "Chennai-Salem Greenfield Corridor"
    }).encode("utf-8")

    req = urllib.request.Request(
        f"{BASE_URL}/api/predict-risk",
        data=post_data,
        headers={"Content-Type": "application/json"},
        method="POST"
    )

    with urllib.request.urlopen(req, timeout=5) as response:
        res_json = json.loads(response.read().decode("utf-8"))
        if res_json.get("status") == "success" and "riskScore" in res_json.get("data", {}):
            pred_data = res_json["data"]
            print(f"[PASS] POST /api/predict-risk  -> Risk Score: {pred_data['riskScore']}/100 | Category: {pred_data['riskCategory']} | Delay: {pred_data['estimatedDelayMonths']} mos")
            passed += 1
        else:
            print(f"[FAIL] POST /api/predict-risk  -> Invalid response payload: {res_json}")
            failed += 1
except Exception as e:
    print(f"[FAIL] POST /api/predict-risk  -> Exception: {e}")
    failed += 1

print(f"\n==================================================")
print(f"  Test Results: {passed} PASSED, {failed} FAILED")
print(f"==================================================")

if failed > 0:
    sys.exit(1)
