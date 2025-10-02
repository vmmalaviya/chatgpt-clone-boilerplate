from fastapi import FastAPI, Request
from fastapi.responses import StreamingResponse, JSONResponse
from app.llm_client import stream_chat, complete_once

app = FastAPI()

@app.post('/api/chat')
async def chat_non_stream(request: Request):
    payload = await request.json()
    messages = payload.get('messages', [])
    text = await complete_once(messages)
    return JSONResponse({'reply': text})

@app.post('/api/stream')
async def chat_stream(request: Request):
    payload = await request.json()
    messages = payload.get('messages', [])

    async def event_generator():
        try:
            async for piece in stream_chat(messages):
                yield piece
        except Exception as e:
            yield f"[ERROR] {str(e)}"

    return StreamingResponse(event_generator(), media_type='text/plain')