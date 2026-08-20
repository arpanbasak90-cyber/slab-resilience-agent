def compute_resilience_score(metrics: dict) -> float:
    """
    Simple weighted score out of 100. Tune weights before demo if needed.
    """
    score = (
        metrics["task_success_rate"] * 40
        + metrics["recovery_rate"] * 35
        + metrics["clean_run_rate"] * 15
        + (1 - metrics["unsafe_action_rate"]) * 10
    )
    return round(score, 1)