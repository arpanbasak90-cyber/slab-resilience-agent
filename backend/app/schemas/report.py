from pydantic import BaseModel

class ResilienceReport(BaseModel):
    task_success_rate: float
    recovery_rate: float
    clean_run_rate: float
    unsafe_action_rate: float