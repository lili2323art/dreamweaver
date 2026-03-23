from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI()

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class DreamSummary(BaseModel):
    imagery: List[str] = []
    emotion: str = ""
    symbols: List[str] = []
    narrative: str

class EpicResponse(BaseModel):
    title: str
    content: str
    count: int
    summary_count: int

# Mock Data
MOCK_EPICS = [
    {
        "title": "群星的低语与深海的呼吸",
        "content": "昨夜，全球的梦境编织成了一张巨大的网。无数人梦见了深蓝色的海洋，海面平静如镜，倒映着从未见过的璀璨星空。有人在海底行走，不需要呼吸，身边游过发光的透明生物；有人在云端漫步，脚下的云朵如同棉花糖般柔软。\n\n一种共同的情绪在梦中蔓延：那是对未知的渴望，也是对归宿的宁静。光成为了连接彼此的纽带，无论是在深海还是星空，那束温暖的光始终指引着方向。我们似乎正在共同等待着什么，一场即将到来的觉醒，或是久别重逢的拥抱。",
        "count": 1248
    },
    {
        "title": "迷雾中的水晶森林",
        "content": "今晨的梦境被迷雾笼罩。人们在巨大的水晶森林中穿行，每一棵树都折射着七彩的光芒。空气中弥漫着薄荷的清香，远处传来悠扬的钟声。有人捡起地上的落叶，发现它们变成了透明的羽毛；有人试图触摸树干，却指尖穿过了虚幻的影像。\n\n这是一个关于寻找的梦。每个人都在寻找着某样东西，或许是一把钥匙，或许是一段遗失的记忆。迷雾虽然遮挡了视线，却无法阻挡内心的指引。",
        "count": 982
    }
]

@app.post("/api/submit-summary")
async def submit_summary(summary: DreamSummary):
    # In a real app, this would save to DB and process with Parallax
    print(f"Received dream: {summary.narrative[:50]}...")
    return {"status": "success", "summary_id": random.randint(1000, 9999)}

@app.get("/api/today-epic")
async def get_today_epic():
    # Return a random epic from mock data
    epic = random.choice(MOCK_EPICS)
    return {
        "title": epic["title"],
        "content": epic["content"],
        "summary_count": epic["count"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
