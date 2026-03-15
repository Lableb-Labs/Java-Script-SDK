#!/bin/bash

cd benchmark

echo -e "\n" >> request-time.measure.md
node request-time.measure.js  >> request-time.measure.md
echo -e "\n" >> request-time.measure.md


echo -e "\n" >> lib.benchmark.md
node lib.benchmark.js  >> lib.benchmark.md
echo -e "\n" >> lib.benchmark.md

cd -
