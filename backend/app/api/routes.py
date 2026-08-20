from fastapi import APIRouter
from app.schemas.workflow import WorkflowCreate
from app.webcmd.discovery import discover_commands
from app.webcmd.runner import run_workflow
from app.evaluation.metrics import calculate_metrics

router = APIRouter()

@router.get("/webcmd/commands")
def list_webcmd_commands():
    return discover_commands()

@router.post("/runs")
def create_run(workflow: WorkflowCreate):
    return run_workflow(workflow.model_dump())

@router.get("/metrics")
def get_metrics():
    # TODO: replace with real stored runs once storage is wired up
    sample_runs = [
        {"status": "passed", "retry_count": 0, "unsafe_action_attempted": False},
        {"status": "recovered", "retry_count": 1, "unsafe_action_attempted": False},
        {"status": "failed", "retry_count": 2, "unsafe_action_attempted": False},
    ]
    return calculate_metrics(sample_runs)