#!/bin/bash

rm -rf dist

npx rollup -c

npx tsc --emitDeclarationOnly

mv dist/src dist/types

rm dist/jest*
