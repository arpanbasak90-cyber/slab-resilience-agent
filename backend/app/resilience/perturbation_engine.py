PERTURBATIONS = {
    "baseline": {"name": "Normal website", "recoverable": True},
    "label_drift": {"name": "Button label changed", "recoverable": True},
    "cookie_modal": {"name": "Cookie modal appears", "recoverable": True},
    "empty_results": {"name": "No matching results", "recoverable": True},
}

def get_perturbation(name: str):
    if name not in PERTURBATIONS:
        raise ValueError(f"Unknown perturbation: {name}")
    return PERTURBATIONS[name]