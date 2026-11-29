#!/bin/bash

EXPECTED="Hello, Test!"

OUTPUT=$(node --input-type=module -e "
import greet from './src/app.js';
console.log(greet('Test'));
")

if [ "$OUTPUT" == "$EXPECTED" ]; then
    echo "✅ Test passed!"
    exit 0
else
    echo "❌ Test failed! Expected '$EXPECTED' but got '$OUTPUT'"
    exit 1
fi