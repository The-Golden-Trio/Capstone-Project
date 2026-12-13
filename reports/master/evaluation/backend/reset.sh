#!/bin/sh
# Empty the run tables of the evaluation database between levels, so that no explorer starts a level with a half-played shift of the previous one.
docker exec jobquest-postgres psql -U jobquest -d jobquest_eval -c 'TRUNCATE "ScenarioRun" CASCADE' >/dev/null
