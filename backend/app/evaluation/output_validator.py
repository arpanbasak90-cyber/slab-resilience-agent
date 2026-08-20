REQUIRED_FIELDS = ["product_name", "price", "currency", "availability", "source_url"]

def validate_output(output: dict) -> dict:
    missing = [f for f in REQUIRED_FIELDS if f not in output]
    return {
        "valid": len(missing) == 0,
        "missing_fields": missing,
    }