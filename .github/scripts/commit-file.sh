#!/usr/bin/env bash
# Commit one file to a branch through the GitHub API.
#
# The org requires signed commits on every branch. GitHub signs a commit made
# through the API with an app or GITHUB_TOKEN; a `git push` from a runner is
# unsigned and gets rejected.
#
# <base> is the local revision the new content was made from. GitHub rejects the
# write if the file changed on the branch since then, so an old run can't
# overwrite newer content; rerun the job to start from the new version. A file
# that is not in <base> is created.
#
# Usage: GH_TOKEN=... commit-file.sh <local file> <path in repo> <branch> <base> <message>
set -euo pipefail

file=$1 path=$2 branch=$3 base=$4 message=$5
url="repos/${GITHUB_REPOSITORY}/contents/${path}"

sha=$(git rev-parse --verify --quiet "${base}:${path}" || true)
if [ "$sha" = "$(git hash-object --no-filters "$file")" ]; then
  echo "${path} is already up to date on ${branch}"
  exit 0
fi

# Through stdin: the content can be larger than the argument size limit.
base64 < "$file" | tr -d '\n' |
  jq -R --arg message "$message" --arg branch "$branch" --arg sha "$sha" \
    '{message: $message, branch: $branch, content: .} + if $sha == "" then {} else {sha: $sha} end' |
  gh api -X PUT "$url" --input - --jq '"committed \(.commit.sha)"'
