import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(
    api_key=os.getenv("FIREWORKS_API_KEY"),
    base_url="https://api.fireworks.ai/inference/v1",
)

MODEL = os.getenv(
    "FIREWORKS_MODEL",
    "accounts/fireworks/models/gemma-3-27b-it",
)


def ask_llm(prompt: str) -> str:
    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role": "system",
                "content": (
                    "You are an expert startup consultant, SEO strategist, "
                    "marketing expert, and business advisor. "
                    "Always return valid JSON only."
                ),
            },
            {
                "role": "user",
                "content": prompt,
            },
        ],
        temperature=0.7,
        max_tokens=1800,
    )

    return response.choices[0].message.content