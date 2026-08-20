import json
import subprocess

def discover_commands():
    try:
        result = subprocess.run(
            ["webcmd", "list", "-f", "json"],
            capture_output=True,
            text=True,
            timeout=30,
        )
        if result.returncode != 0:
            raise RuntimeError(result.stderr)
        return json.loads(result.stdout)
    except FileNotFoundError:
        # webcmd CLI not installed yet — return a placeholder so the API doesn't crash
        return {"error": "webcmd CLI not found. Install it before running discovery."}