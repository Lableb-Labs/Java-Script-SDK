#!/bin/bash

MODE=development npx rollup -c

yarn unlink 
yarn link
