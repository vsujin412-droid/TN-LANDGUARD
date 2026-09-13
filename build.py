"""
TN-LANDGUARD Cross-Platform Universal Build Runner
Compiles all JSX components into a single standalone cross-browser app.bundle.js
and builds the production dist/ distribution.
"""

import subprocess
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Potential Node.js executable paths on Windows and other platforms
node_candidates = [
    "node",
    os.path.expandvars(r"%LOCALAPPDATA%\Programs\cursor\resources\app\resources\helpers\node.exe"),
    r"C:\Program Files\nodejs\node.exe",
    r"C:\Program Files (x86)\nodejs\node.exe",
    os.path.expandvars(r"%APPDATA%\npm\node.cmd")
]

selected_node = None
for candidate in node_candidates:
    try:
        res = subprocess.run([candidate, "-v"], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, cwd=BASE_DIR)
        if res.returncode == 0:
            selected_node = candidate
            break
    except Exception:
        continue

if not selected_node:
    print("Warning: Could not find system node.exe. Searching PATH...")
    selected_node = "node"

print(f"--- Running TN-LANDGUARD Build using: {selected_node} ---")
build_script = os.path.join(BASE_DIR, "build.js")

result = subprocess.run([selected_node, build_script], cwd=BASE_DIR)
if result.returncode == 0:
    print("\n[SUCCESS] TN-LANDGUARD Production Cross-Browser Build Completed Successfully!")
else:
    print(f"\n[ERROR] Build exited with error code {result.returncode}")
    sys.exit(result.returncode)
