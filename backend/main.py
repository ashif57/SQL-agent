from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from utils.llm_handler import call_llm
from utils.parser_utils import format_sql
from utils.db_connector import run_query
from fastapi.middleware.cors import CORSMiddleware
import re
import os

app = FastAPI()

# Get the directory of the current script
script_dir = os.path.dirname(os.path.abspath(__file__))

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

class NlToSqlRequest(BaseModel):
    text: str
    dialect: str

class SqlToOrmRequest(BaseModel):
    sql: str

class TalkToDbRequest(BaseModel):
    query: str
    db_host: str
    db_port: str
    db_name: str
    db_user: str
    db_pass: str

def extract_sql_block(text):
    matches = re.findall(r"```sql\n(.*?)```", text, re.DOTALL)
    return matches[0].strip() if matches else text.strip()

@app.post("/nl-to-sql/")
def nl_to_sql(request: NlToSqlRequest):
    try:
        prompt_path = os.path.join(script_dir, "prompts", "nl_to_sql_basic.txt")
        with open(prompt_path, "r", encoding="utf-8") as f:
            prompt = f"-- Generate SQL compatible with {request.dialect}\n\n" + f.read()
        final_prompt = prompt.replace("{user_input}", request.text)
        result = call_llm(final_prompt)
        formatted_sql = format_sql(result)
        return {"sql": result, "formatted_sql": formatted_sql}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/sql-to-orm/")
def sql_to_orm(request: SqlToOrmRequest):
    try:
        prompt_path = os.path.join(script_dir, "prompts", "sql_to_orm.txt")
        with open(prompt_path, "r", encoding="utf-8") as f:
            prompt = f.read()
        final_prompt = prompt.replace("{user_input}", request.sql)
        result = call_llm(final_prompt)
        return {"orm_code": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/talk-to-db/")
def talk_to_db(request: TalkToDbRequest):
    try:
        prompt_path = os.path.join(script_dir, "prompts", "nl_to_sql.txt")
        with open(prompt_path, "r", encoding="utf-8") as f:
            base_prompt = f"-- Generate SQL compatible with PostgreSQL\n\n" + f.read()
        final_prompt = base_prompt.replace("{user_input}", request.query)

        raw_output = call_llm(final_prompt)
        extracted_sql = extract_sql_block(raw_output)

        df = run_query(extracted_sql, request.db_host, request.db_port, request.db_name, request.db_user, request.db_pass)

        return {"sql": extracted_sql, "result": df.to_dict(orient="records")}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
