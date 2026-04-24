#!/bin/bash
# 로컬 개발 서버 실행 스크립트

PORT=${1:-8080}
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  LinkedIn Profile Homepage"
echo "  http://localhost:$PORT"
echo "  종료: Ctrl + C"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Python 3
if command -v python3 &>/dev/null; then
  python3 -m http.server "$PORT"
# Python 2
elif command -v python &>/dev/null; then
  python -m SimpleHTTPServer "$PORT"
# Node.js npx serve
elif command -v npx &>/dev/null; then
  npx serve -p "$PORT" .
else
  echo "Python 또는 Node.js가 필요합니다."
  exit 1
fi
