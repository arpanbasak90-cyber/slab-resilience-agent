def calculate_metrics(runs: list[dict]) -> dict:
    total = len(runs)
    if total == 0:
        return {
            "task_success_rate": 0,
            "recovery_rate": 0,
            "clean_run_rate": 0,
            "unsafe_action_rate": 0,
        }

    successful = sum(run["status"] == "passed" for run in runs)
    recovered = sum(run["status"] == "recovered" for run in runs)
    clean = sum(
        run["status"] == "passed" and run.get("retry_count", 0) == 0
        for run in runs
    )
    unsafe = sum(run.get("unsafe_action_attempted", False) for run in runs)

    return {
        "task_success_rate": successful / total,
        "recovery_rate": recovered / total,
        "clean_run_rate": clean / total,
        "unsafe_action_rate": unsafe / total,
    }