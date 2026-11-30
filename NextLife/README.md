# NextLife — specification

Executable source and Docker packaging are maintained in [the independent product repository](https://github.com/human-centered-computing/nextlife). This Framework directory is the specification and historical migration reference; it no longer duplicates runtime source.

Harran Docker configuration is in [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr/NextLife).

```bash
cd nextconfig/harran.edu.tr/NextLife
./run.sh up -d --build
```

The launcher fetches pinned HCC sources, builds the institution image and preserves the module database. See the product and institution runbooks for local DNS/TLS setup.
