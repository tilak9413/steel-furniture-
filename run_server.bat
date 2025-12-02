@echo off
node backend/server.js > server.log 2>&1
type server.log
