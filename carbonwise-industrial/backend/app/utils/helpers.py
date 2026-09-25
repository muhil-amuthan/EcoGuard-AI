import os
import json
from typing import List, Dict, Any

def load_json_file(filepath: str, default: Any = None) -> Any:
    if os.path.exists(filepath):
        with open(filepath, "r", encoding="utf-8") as f:
            return json.load(f)
    return default if default is not None else {}
