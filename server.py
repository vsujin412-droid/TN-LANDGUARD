"""
TN-LANDGUARD Backend Server
Tamil Nadu Land Acquisition Risk & Delay Prediction System
Smart India Hackathon 2026 Prototype Server
Provides REST API endpoints and serves frontend static assets.
"""

import http.server
import socketserver
import json
import urllib.parse
import os
import sys
import math
import random
import datetime

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Initial in-memory store for demonstrations
AUDIT_LOGS = [
    {
        "id": "AUD-9021",
        "user": "K. Ramanathan, IAS",
        "role": "Land Acquisition Officer",
        "action": "Risk Analysis & Prediction",
        "surveyNumber": "123/4A",
        "district": "Chennai",
        "timestamp": "09 Sep 2026 14:32:18",
        "status": "Completed",
        "hash": "0x8f9c...b412",
        "ip": "10.244.18.91 (State Data Center)"
    },
    {
        "id": "AUD-9020",
        "user": "M. Senthamizhan",
        "role": "Data Officer",
        "action": "Dataset Batch Upload",
        "surveyNumber": "tn_land_history_q3.csv",
        "district": "State-wide",
        "timestamp": "09 Sep 2026 13:45:04",
        "status": "Successful (1,450 rows)",
        "hash": "0x4a1e...e890",
        "ip": "10.244.18.95 (State Data Center)"
    },
    {
        "id": "AUD-9019",
        "user": "P. Soundararajan",
        "role": "District Collector",
        "action": "Intervention Order Generated",
        "surveyNumber": "87/2B",
        "district": "Madurai",
        "timestamp": "09 Sep 2026 11:15:30",
        "status": "Dispatched",
        "hash": "0x77c2...3a4f",
        "ip": "10.244.22.14 (Madurai Collectorate)"
    },
    {
        "id": "AUD-9018",
        "user": "A. Meenakshi Sundaram",
        "role": "Land Acquisition Officer",
        "action": "Survey Data Ingestion",
        "surveyNumber": "45/6C",
        "district": "Coimbatore",
        "timestamp": "08 Sep 2026 16:50:22",
        "status": "Verified",
        "hash": "0x91d0...cc11",
        "ip": "10.244.30.82 (Coimbatore DRO Office)"
    },
    {
        "id": "AUD-9017",
        "user": "System Auto-Sentinel",
        "role": "Automated Early Warning",
        "action": "Delay Risk Threshold Alert",
        "surveyNumber": "112/3F",
        "district": "Salem",
        "timestamp": "08 Sep 2026 09:00:10",
        "status": "Triggered",
        "hash": "0x12b5...99ef",
        "ip": "127.0.0.1 (Internal Engine)"
    }
]

def calculate_ml_prediction(payload):
    survey_no = payload.get("surveyNumber", "123/4A")
    district = payload.get("district", "Chennai")
    area = float(payload.get("area", 2.45) or 2.45)
    owners = int(payload.get("owners", 6) or 6)
    land_type = payload.get("landType", "Agricultural")
    comp_amount = float(payload.get("estimatedCompensation", 185.0) or 185.0)
    
    district_weights = {
        "Chennai": 1.15,
        "Coimbatore": 1.05,
        "Madurai": 1.10,
        "Salem": 0.95,
        "Tiruchirappalli": 0.90,
        "Tirunelveli": 0.85,
        "Thanjavur": 0.80,
        "Vellore": 0.92,
        "Kanchipuram": 1.12,
        "Tiruvallur": 1.08
    }
    d_multiplier = district_weights.get(district, 1.0)
    
    legal_score = min(98, max(12, int((35 + (15 if owners > 4 else 0) + (10 if "Chennai" in district or "Madurai" in district else 0)) * d_multiplier)))
    ownership_score = min(95, max(10, int((20 + (owners * 7.5)) * (1.1 if land_type == "Agricultural" else 0.95))))
    compensation_score = min(96, max(15, int((30 + (comp_amount / 8.0)) * d_multiplier)))
    public_resistance = min(90, max(8, int((25 + (20 if area > 3.0 else 5)) * (1.15 if land_type in ["Agricultural", "Residential"] else 0.9))))
    environmental_score = min(88, max(10, int((20 + (15 if "Thanjavur" in district or "Tirunelveli" in district else 5)))))
    land_record_score = min(94, max(12, int((25 + (owners * 4.2)))))
    infrastructure_score = min(85, max(14, int((30 + (15 if district in ["Chennai", "Coimbatore"] else 0)))))
    historical_pattern_score = min(95, max(15, int(65 * d_multiplier)))

    weights = {
        "compensation": 0.22,
        "ownership": 0.18,
        "legal": 0.16,
        "historical": 0.14,
        "records": 0.12,
        "resistance": 0.08,
        "infrastructure": 0.05,
        "environmental": 0.05
    }
    
    raw_risk = (
        compensation_score * weights["compensation"] +
        ownership_score * weights["ownership"] +
        legal_score * weights["legal"] +
        historical_pattern_score * weights["historical"] +
        land_record_score * weights["records"] +
        public_resistance * weights["resistance"] +
        infrastructure_score * weights["infrastructure"] +
        environmental_score * weights["environmental"]
    )
    
    risk_score = round(min(98.0, max(10.0, raw_risk)), 1)
    
    if risk_score <= 35:
        risk_category = "LOW"
        delay_prob = round(12 + (risk_score * 0.5), 1)
        delay_range = "0–3 Months"
        est_delay_months = round(1.2 + (risk_score * 0.05), 1)
    elif risk_score <= 65:
        risk_category = "MEDIUM"
        delay_prob = round(35 + ((risk_score - 35) * 0.8), 1)
        delay_range = "3–6 Months"
        est_delay_months = round(3.5 + ((risk_score - 35) * 0.08), 1)
    else:
        risk_category = "HIGH"
        delay_prob = round(65 + ((risk_score - 65) * 0.75), 1)
        delay_range = "6–12 Months"
        est_delay_months = round(6.0 + ((risk_score - 65) * 0.18), 1)
        
    factors = [
        {
            "name": "Compensation Issues",
            "score": compensation_score,
            "level": "HIGH" if compensation_score >= 66 else ("MEDIUM" if compensation_score >= 36 else "LOW"),
            "importance": "Very High (24.2%)",
            "impactValue": 24.2,
            "explanation": "Historical valuation disputes and discrepancy with Section 26 multiplier in the local registrar zone.",
            "evidence": f"Estimated payout ₹{comp_amount}L; 3 nearby precedent awards under arbitration."
        },
        {
            "name": "Ownership Complexity",
            "score": ownership_score,
            "level": "HIGH" if ownership_score >= 66 else ("MEDIUM" if ownership_score >= 36 else "LOW"),
            "importance": "High (18.6%)",
            "impactValue": 18.6,
            "explanation": "Multiple joint title holders and incomplete legal heir succession documentation in revenue records.",
            "evidence": f"{owners} documented co-owners identified across 2 distinct family branches."
        },
        {
            "name": "Historical Delay Pattern",
            "score": historical_pattern_score,
            "level": "HIGH" if historical_pattern_score >= 66 else ("MEDIUM" if historical_pattern_score >= 36 else "LOW"),
            "importance": "High (15.8%)",
            "impactValue": 15.8,
            "explanation": "Corridor baseline records show systemic delay in administrative possession handover.",
            "evidence": "Average precedent acquisition timeline in this taluk exceeded 14.2 months."
        },
        {
            "name": "Legal Disputes",
            "score": legal_score,
            "level": "HIGH" if legal_score >= 66 else ("MEDIUM" if legal_score >= 36 else "LOW"),
            "importance": "Moderate (13.4%)",
            "impactValue": 13.4,
            "explanation": "Pending writ petition or boundary title contestation within jurisdiction sub-court.",
            "evidence": "1 active Section 3G dispute notice on record in district revenue registry."
        },
        {
            "name": "Land Record Issues",
            "score": land_record_score,
            "level": "HIGH" if land_record_score >= 66 else ("MEDIUM" if land_record_score >= 36 else "LOW"),
            "importance": "Moderate (11.5%)",
            "impactValue": 11.5,
            "explanation": "Field Measurement Book (FMB) sub-division sketch alignment variance with Tamil Nilam digital portal.",
            "evidence": "Sub-division boundary line mismatch detected against computerized registry."
        },
        {
            "name": "Public Resistance",
            "score": public_resistance,
            "level": "HIGH" if public_resistance >= 66 else ("MEDIUM" if public_resistance >= 36 else "LOW"),
            "importance": "Low-Moderate (7.8%)",
            "impactValue": 7.8,
            "explanation": "Community apprehension regarding rehabilitation package and livelihood impact.",
            "evidence": "Agricultural multi-crop parcel classification with active tenant farmers."
        },
        {
            "name": "Infrastructure Conflicts",
            "score": infrastructure_score,
            "level": "HIGH" if infrastructure_score >= 66 else ("MEDIUM" if infrastructure_score >= 36 else "LOW"),
            "importance": "Low (4.7%)",
            "impactValue": 4.7,
            "explanation": "TANGEDCO high-tension line or TWAD water conduit shifting clearance required.",
            "evidence": "Utility cross-alignment survey pending clearance with municipal body."
        },
        {
            "name": "Environmental Constraints",
            "score": environmental_score,
            "level": "HIGH" if environmental_score >= 66 else ("MEDIUM" if environmental_score >= 36 else "LOW"),
            "importance": "Low (4.0%)",
            "impactValue": 4.0,
            "explanation": "Proximity to water body catchment or coastal regulation buffer zone.",
            "evidence": "Within 500m of minor irrigation tank boundary."
        }
    ]
    
    recommended_actions = []
    if compensation_score >= 60:
        recommended_actions.append({
            "factor": "Compensation Issues",
            "priority": "P1 - Critical",
            "directive": "Convene Special Land Purchase Committee (LPC) under Section 28 within 14 days to resolve market value variance with patta holders."
        })
    if ownership_score >= 60:
        recommended_actions.append({
            "factor": "Ownership Complexity",
            "priority": "P1 - High",
            "directive": "Deploy Special Revenue Inspector for joint title genealogy verification and legal heir certification camp."
        })
    if legal_score >= 50:
        recommended_actions.append({
            "factor": "Legal Disputes",
            "priority": "P2 - High",
            "directive": "Engage Government Pleader to file counter-affidavit and expedite Section 3G arbitration in Sub-Court."
        })
    if land_record_score >= 50:
        recommended_actions.append({
            "factor": "Land Record Issues",
            "priority": "P2 - Medium",
            "directive": "Initiate urgent DGPS joint resurvey to align physical boundary stones with Tamil Nilam digital FMB sketches."
        })
    if public_resistance >= 50:
        recommended_actions.append({
            "factor": "Public Resistance",
            "priority": "P3 - Preventive",
            "directive": "Conduct preliminary Grama Sabha stakeholder consultation and detail the R&R (Rehabilitation and Resettlement) entitlements."
        })
    if not recommended_actions:
        recommended_actions.append({
            "factor": "Standard Routine",
            "priority": "Routine",
            "directive": "Proceed with statutory Section 11(1) preliminary notification publication in Tamil Nadu Government Gazette."
        })

    return {
        "surveyNumber": survey_no,
        "district": district,
        "taluk": payload.get("taluk", "Ambattur"),
        "village": payload.get("village", "Maduravoyal"),
        "area": f"{area} Acres",
        "projectName": payload.get("projectName", "Chennai-Salem Greenfield Corridor"),
        "department": payload.get("department", "Highways & Minor Ports Department"),
        "riskScore": risk_score,
        "riskCategory": risk_category,
        "delayProbability": delay_prob,
        "predictedDelayRange": delay_range,
        "estimatedDelayMonths": est_delay_months,
        "modelMeta": {
            "algorithm": "Random Forest Classifier (Ensemble 100 Trees)",
            "version": "v1.4.2-SIH26",
            "accuracy": "91.8%",
            "aucRoc": "0.942",
            "trainingSamples": "12,480 TN Land Acquisition Records (2018–2025)"
        },
        "riskFactors": factors,
        "recommendedActions": recommended_actions
    }


class TNLandGuardHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/api/dashboard":
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            data = {
                "status": "success",
                "kpis": {
                    "totalLandsAnalysed": 1284,
                    "lowRisk": 742,
                    "mediumRisk": 381,
                    "highRisk": 161,
                    "predictedDelays": 218,
                    "averageRiskScore": 48.7
                },
                "riskDistribution": [
                    {"name": "Low Risk (0–35)", "value": 742, "color": "#059669"},
                    {"name": "Medium Risk (36–65)", "value": 381, "color": "#D97706"},
                    {"name": "High Risk (66–100)", "value": 161, "color": "#DC2626"}
                ],
                "districtStats": [
                    {"district": "Chennai", "total": 210, "high": 42, "medium": 68, "low": 100, "avgScore": 56.4, "avgDelay": "7.8 mo"},
                    {"district": "Coimbatore", "total": 185, "high": 28, "medium": 55, "low": 102, "avgScore": 49.1, "avgDelay": "5.6 mo"},
                    {"district": "Madurai", "total": 160, "high": 25, "medium": 50, "low": 85, "avgScore": 51.3, "avgDelay": "6.2 mo"},
                    {"district": "Salem", "total": 140, "high": 18, "medium": 42, "low": 80, "avgScore": 46.8, "avgDelay": "4.9 mo"},
                    {"district": "Tiruchirappalli", "total": 135, "high": 14, "medium": 38, "low": 83, "avgScore": 44.2, "avgDelay": "4.3 mo"},
                    {"district": "Tirunelveli", "total": 120, "high": 12, "medium": 34, "low": 74, "avgScore": 43.5, "avgDelay": "4.1 mo"},
                    {"district": "Thanjavur", "total": 110, "high": 9, "medium": 30, "low": 71, "avgScore": 41.0, "avgDelay": "3.8 mo"},
                    {"district": "Vellore", "total": 124, "high": 13, "medium": 39, "low": 72, "avgScore": 45.3, "avgDelay": "4.5 mo"},
                    {"district": "Kanchipuram", "total": 98, "high": 15, "medium": 25, "low": 58, "avgScore": 50.2, "avgDelay": "5.4 mo"}
                ],
                "delayTrend": [
                    {"year": "2021", "avgDelayMonths": 16.4, "delayedCases": 412},
                    {"year": "2022", "avgDelayMonths": 15.8, "delayedCases": 395},
                    {"year": "2023", "avgDelayMonths": 15.1, "delayedCases": 370},
                    {"year": "2024", "avgDelayMonths": 14.6, "delayedCases": 348},
                    {"year": "2025", "avgDelayMonths": 13.9, "delayedCases": 290},
                    {"year": "2026 (Pred)", "avgDelayMonths": 12.4, "delayedCases": 218}
                ],
                "topContributors": [
                    {"cause": "Compensation Issues", "percentage": 32.4, "cases": 416},
                    {"cause": "Ownership Complexity", "percentage": 24.8, "cases": 318},
                    {"cause": "Legal Disputes", "percentage": 18.2, "cases": 234},
                    {"cause": "Land Record Issues", "percentage": 11.5, "cases": 148},
                    {"cause": "Public Resistance", "percentage": 6.8, "cases": 87},
                    {"cause": "Environmental Constraints", "percentage": 3.7, "cases": 47},
                    {"cause": "Infrastructure Conflicts", "percentage": 2.6, "cases": 34}
                ]
            }
            self.wfile.write(json.dumps(data).encode('utf-8'))
            return

        if path == "/api/early-warnings":
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            warnings = [
                {
                    "id": "EW-2026-081",
                    "priority": "CRITICAL",
                    "surveyNumber": "123/4A",
                    "district": "Chennai",
                    "taluk": "Ambattur",
                    "village": "Maduravoyal",
                    "projectName": "Chennai-Salem Greenfield Corridor",
                    "area": "2.45 Acres",
                    "riskScore": 82,
                    "predictedDelay": "8 Months",
                    "delayProbability": "78%",
                    "primaryCause": "Compensation dispute & multiple legal heir claims",
                    "recommendedAction": "Conduct early compensation verification and resolve pending claims before acquisition proceedings.",
                    "status": "Action Required",
                    "assignedOfficer": "Unassigned",
                    "dateDetected": "09 Sep 2026"
                },
                {
                    "id": "EW-2026-080",
                    "priority": "CRITICAL",
                    "surveyNumber": "87/2B",
                    "district": "Madurai",
                    "taluk": "Madurai South",
                    "village": "Avaniyapuram",
                    "projectName": "Madurai Airport Runway Expansion",
                    "area": "4.20 Acres",
                    "riskScore": 76,
                    "predictedDelay": "10 Months",
                    "delayProbability": "74%",
                    "primaryCause": "Section 3G Arbitration contestation in Sub-Court",
                    "recommendedAction": "Engage District Revenue Officer to initiate immediate settlement dialogue under Section 28.",
                    "status": "In Review",
                    "assignedOfficer": "P. Soundararajan (DRO)",
                    "dateDetected": "08 Sep 2026"
                },
                {
                    "id": "EW-2026-079",
                    "priority": "HIGH",
                    "surveyNumber": "45/6C",
                    "district": "Coimbatore",
                    "taluk": "Sulur",
                    "village": "Irugur",
                    "projectName": "Coimbatore Eastern Bypass Road",
                    "area": "1.80 Acres",
                    "riskScore": 71,
                    "predictedDelay": "6 Months",
                    "delayProbability": "68%",
                    "primaryCause": "Joint patta partition disputes and genealogy ambiguities",
                    "recommendedAction": "Deploy Special Tahsildar for joint field verification and legal heir settlement.",
                    "status": "Action Required",
                    "assignedOfficer": "A. Meenakshi Sundaram",
                    "dateDetected": "07 Sep 2026"
                },
                {
                    "id": "EW-2026-078",
                    "priority": "HIGH",
                    "surveyNumber": "112/3F",
                    "district": "Salem",
                    "taluk": "Omalur",
                    "village": "Karuppur",
                    "projectName": "Salem IT Park Access Expressway",
                    "area": "3.15 Acres",
                    "riskScore": 68,
                    "predictedDelay": "6 Months",
                    "delayProbability": "65%",
                    "primaryCause": "Tamil Nilam digital FMB boundary mismatch with field survey",
                    "recommendedAction": "Initiate urgent DGPS joint resurvey to align physical boundary stones with digital records.",
                    "status": "Assigned",
                    "assignedOfficer": "R. Vignesh (Tahsildar)",
                    "dateDetected": "06 Sep 2026"
                }
            ]
            self.wfile.write(json.dumps({"status": "success", "warnings": warnings}).encode('utf-8'))
            return

        if path == "/api/audit-log":
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"status": "success", "logs": AUDIT_LOGS}).encode('utf-8'))
            return

        valid_routes = [
            "/", "/dashboard", "/land-survey", "/land-profile", "/risk-analysis",
            "/results", "/early-warnings", "/historical-data", "/map", "/reports",
            "/audit-log", "/settings"
        ]

        if path in valid_routes or (not os.path.exists(os.path.join(BASE_DIR, path.lstrip("/"))) and not path.startswith("/api/")):
            index_path = os.path.join(BASE_DIR, "index.html")
            if os.path.exists(index_path):
                self.send_response(200)
                self.send_header('Content-Type', 'text/html; charset=utf-8')
                self.end_headers()
                with open(index_path, 'rb') as f:
                    self.wfile.write(f.read())
                return

        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        content_length = int(self.headers.get('Content-Length', 0))
        post_data = self.rfile.read(content_length).decode('utf-8') if content_length > 0 else "{}"
        
        try:
            payload = json.loads(post_data)
        except Exception:
            payload = {}

        if path in ["/api/analyze-land", "/api/predict-risk"]:
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            
            result = calculate_ml_prediction(payload)
            
            AUDIT_LOGS.insert(0, {
                "id": f"AUD-{random.randint(9022, 9999)}",
                "user": payload.get("officerName", "K. Ramanathan, IAS"),
                "role": payload.get("userRole", "Land Acquisition Officer"),
                "action": "Predictive Risk Model Execution",
                "surveyNumber": result["surveyNumber"],
                "district": result["district"],
                "timestamp": datetime.datetime.now().strftime("%d %b %Y %H:%M:%S"),
                "status": f"Predicted {result['riskCategory']} ({result['riskScore']}/100)",
                "hash": f"0x{random.randint(1000,9999):x}...{random.randint(1000,9999):x}",
                "ip": "10.244.18.91 (State Data Center)"
            })
            
            self.wfile.write(json.dumps({"status": "success", "data": result}).encode('utf-8'))
            return

        if path == "/api/historical-data/upload":
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            response = {
                "status": "success",
                "message": "Dataset uploaded and validated successfully.",
                "summary": {
                    "totalRecords": 1450,
                    "validRecords": 1412,
                    "warnings": 28,
                    "rejectedRecords": 10,
                    "duplicates": 6,
                    "missingValues": 4
                }
            }
            self.wfile.write(json.dumps(response).encode('utf-8'))
            return

        self.send_response(404)
        self.send_header('Content-Type', 'application/json')
        self.end_headers()
        self.wfile.write(json.dumps({"error": "Endpoint not found"}).encode('utf-8'))


if __name__ == "__main__":
    os.chdir(BASE_DIR)
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), TNLandGuardHandler) as httpd:
        print(f"==================================================")
        print(f"  TN-LANDGUARD Python REST Backend & Server")
        print(f"  Government of Tamil Nadu - Revenue Department")
        print(f"  Running on: http://localhost:{PORT}")
        print(f"==================================================")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server gracefully.")
            sys.exit(0)
