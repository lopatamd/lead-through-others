# Lead Through Others

Browser leadership practice game for a Principal Tech Lead: delegate, coach tech leads, redirect PMs, and resist hero mode. Built with the [Game-Anything](https://github.com/HKUDS/Game-Anything) harness (`branching-story` template).

**Play:** https://lopatamd.github.io/lead-through-others/

## Local play

```sh
npx --yes github:HKUDS/Game-Anything ga serve .
```

Open the printed URL (use `?seed=1` for a reproducible quarter).

## Verify

```sh
git clone https://github.com/HKUDS/Game-Anything.git /tmp/Game-Anything
cd /tmp/Game-Anything && npm install
node /tmp/Game-Anything/harness/cli/ga.mjs verify /path/to/lead-through-others
```

## License

Game content: MIT. Style pack assets under `game/assets/` follow their bundled licenses.