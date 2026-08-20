def parse_trace(trace_data: dict) -> list[dict]:
    """
    Placeholder trace parser.
    Once webcmd's real trace format is confirmed, parse step-by-step events here.
    """
    steps = trace_data.get("steps", [])
    return [
        {
            "step": s.get("name"),
            "status": s.get("status"),
            "duration_ms": s.get("duration_ms"),
        }
        for s in steps
    ]