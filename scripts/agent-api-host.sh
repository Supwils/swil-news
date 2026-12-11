#!/usr/bin/env bash
#
# agent-api-host.sh — print the API host the configured agent backend talks to.
#
# The network preflights in daily-news-and-commit.sh and run_all_news.sh probe
# this host, so a Claude run checks Anthropic rather than Cursor.

case "${NEWS_AGENT_BACKEND:-cursor}" in
  claude) echo "api.anthropic.com" ;;
  codex) echo "chatgpt.com" ;;
  *) echo "api2.cursor.sh" ;;
esac
