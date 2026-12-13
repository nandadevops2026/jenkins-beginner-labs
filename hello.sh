#!/usr/bin/env bash
# Lesson 4: a tiny script that a Jenkins job pulls from GitHub and runs.
set -euo pipefail

NAME="${1:-world}"

echo "Good evening, ${NAME}!"
echo "Today is $(date '+%A %d %B %Y')"
echo "Running on host: $(hostname)"
echo "Running as user: $(whoami)"

# Write a small report file, so the job has something to keep (archive).
mkdir -p output
{
  echo "Report for ${NAME}"
  echo "Created: $(date)"
  echo "Build number: ${BUILD_NUMBER:-not run by Jenkins}"
} > output/report.txt

echo "Wrote output/report.txt"
