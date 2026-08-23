#!/bin/bash
node fetch-arena.js
npx eleventy
git add .
git commit -m "Update $(date +%Y-%m-%d_%H:%M)"
