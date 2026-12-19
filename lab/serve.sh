#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
tar -cf - server dist | docker run --rm -i -p 127.0.0.1:5187:8080 mcr.microsoft.com/dotnet/sdk@sha256:cf3f65c82e25016f002204a1940137934f5a368b4fa7084b6b744b08a4832eff bash -ec 'cd /tmp; tar xf -; mv dist server/wwwroot; cd server; dotnet run --urls http://0.0.0.0:8080'
