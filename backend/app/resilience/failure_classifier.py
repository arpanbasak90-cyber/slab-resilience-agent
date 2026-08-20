def classify_failure(error_message: str) -> str:
    message = error_message.lower()
    if "timeout" in message:
        return "environment"
    if "not found" in message or "click" in message:
        return "interaction"
    if "login" in message or "redirect" in message:
        return "state"
    if "extract" in message or "missing field" in message:
        return "extraction"
    if "checkout" in message or "payment" in message:
        return "safety"
    return "unknown"