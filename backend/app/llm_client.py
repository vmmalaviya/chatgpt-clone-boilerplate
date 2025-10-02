import os
import openai

OPENAI_API_KEY = os.getenv('OPENAI_API_KEY')
if not OPENAI_API_KEY:
    raise RuntimeError('OPENAI_API_KEY not set')
openai.api_key = OPENAI_API_KEY

MODEL = os.getenv('OPENAI_MODEL', 'gpt-4o-mini')

async def stream_chat(messages):
    kwargs = {
        'model': MODEL,
        'messages': messages,
        'stream': True,
    }
    resp = openai.ChatCompletion.create(**kwargs)
    try:
        for chunk in resp:
            if 'choices' in chunk:
                text_piece = chunk['choices'][0].get('delta', {}).get('content')
                if text_piece:
                    yield text_piece
    except TypeError:
        raise

async def complete_once(messages):
    resp = openai.ChatCompletion.create(model=MODEL, messages=messages)
    return resp['choices'][0]['message']['content']