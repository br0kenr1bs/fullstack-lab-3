import re
from typing import Dict, List

POSITIVE_WORDS = [
    "отличн", "хорош", "супер", "быстр", "вежлив", "приятн", "вкусн",
    "качествен", "понравил", "рекоменд", "класс", "удобн", "прекрасн",
    "замечательн", "спасибо", "доволен", "довольна", "идеальн", "молодц",
    "оперативн", "доброжелательн", "надежн"
]

NEGATIVE_WORDS = [
    "ужасн", "плох", "медлен", "долг", "хам", "груб", "невежлив",
    "некачествен", "сломал", "брак", "не понравил", "разочарован",
    "отвратительн", "кошмар", "опозда", "грязн", "холодн", "дорог",
    "проблем", "ужас", "худш", "не совету", "не рекоменд", "обман"
]

CATEGORY_KEYWORDS: Dict[str, List[str]] = {
    "staff": [
        "персонал", "сотрудник", "менеджер", "администратор", "официант",
        "консультант", "поддержк", "оператор", "продавец", "вежлив", "хам",
        "груб", "обслужив", "отношени", "помог", "подсказал"
    ],
    "speed": [
        "скорост", "быстр", "медлен", "долг", "ждат", "ожидани", "очеред",
        "оперативн", "время", "минут", "час", "опозда", "задержк", "доставк",
        "моментальн", "сразу", "тянул"
    ],
    "quality": [
        "качеств", "брак", "сломал", "работает", "прочн", "материал",
        "вкусн", "свеж", "грязн", "чист", "сборк", "надежн", "товар",
        "продукт", "услуг", "результат", "поломк"
    ],
}


def classify_comment(text: str) -> dict:
    cleaned = re.sub(r"[^\w\s]", " ", text.lower())

    pos_score = sum(1 for word in POSITIVE_WORDS if word in cleaned)
    neg_score = sum(1 for word in NEGATIVE_WORDS if word in cleaned)

    if "не хорош" in cleaned or "не отличн" in cleaned or "не быстр" in cleaned or "не вежлив" in cleaned:
        neg_score += 2

    sentiment = "positive" if pos_score >= neg_score else "negative"

    category_scores = {
        cat: sum(1 for kw in keywords if kw in cleaned)
        for cat, keywords in CATEGORY_KEYWORDS.items()
    }

    best_category = max(category_scores, key=category_scores.get)
    category = "general" if category_scores[best_category] == 0 else best_category

    return {
        "sentiment": sentiment,
        "category": category,
    }