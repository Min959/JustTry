#!/usr/bin/env python3
"""依日期從語錄庫選出今日語錄，供 GitHub Actions 每日更新。"""
from datetime import date
import json
from pathlib import Path

BASE = Path(__file__).resolve().parent
quotes = json.loads((BASE / "data" / "quotes.json").read_text(encoding="utf-8"))
if not quotes:
    raise SystemExit("語錄資料庫是空的")
today = date.today().isoformat()
# 日期序號輪替，讓每天自動切換一則；新增語錄後也會自動納入輪替。
index = date.today().toordinal() % len(quotes)
payload = {"date": today, "quote_id": quotes[index]["id"]}
target = BASE / "data" / "daily.json"
target.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"今日語錄已更新：{today} -> {payload['quote_id']}")
