#!/bin/sh

cleanup() {
  kill $PID1 $PID2 2>/dev/null
  exit
}

trap cleanup SIGINT SIGTERM

node --experimental-async-context-frame server.js &
PID1=$!

node --experimental-async-context-frame doprintkeys.js &
PID2=$!

wait -n

kill $PID1 $PID2 2>/dev/null
