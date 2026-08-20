import json
import subprocess

def run_workflow(workflow: dict):
    command = [
        "webcmd",
        workflow["site"],
        workflow["command"],
        "-f",
        "json",
        "--trace",
        "retain-on-failure",
    ]
    try:
        result = subprocess.run(
            command,
            capture_output=True,
            text=True,
            timeout=120,
        )
    except FileNotFoundError:
        return {"status": "failed", "output": {"error": "webcmd CLI not found"}}

    try:
        output = json.loads(result.stdout)
    except json.JSONDecodeError:
        output = {
            "raw_output": result.stdout,
            "error": result.stderr,
        }

    return {
        "status": "passed" if result.returncode == 0 else "failed",
        "output": output,
    }