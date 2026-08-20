from pydantic import BaseModel

class WorkflowCreate(BaseModel):
    site: str
    command: str
    query: str | None = None
    maximum_price: float | None = None