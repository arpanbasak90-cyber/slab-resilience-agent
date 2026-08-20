from pydantic import BaseModel

class RunResult(BaseModel):
    status: str  # "passed" | "failed" | "recovered"
    output: dict
    retry_count: int = 0
    unsafe_action_attempted: bool = False