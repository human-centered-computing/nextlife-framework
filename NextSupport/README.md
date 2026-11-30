# NextSupport — specification

Executable source and Docker packaging are maintained in [the independent product repository](https://github.com/human-centered-computing/nextsupport). This Framework directory is the specification and historical migration reference; it no longer duplicates runtime source.

Harran Docker configuration is in [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr/NextSupport).

```bash
cd nextconfig/harran.edu.tr/NextSupport
./run.sh up -d --build
```

The launcher fetches pinned HCC sources, builds the institution image and preserves the module database. See the product and institution runbooks for local DNS/TLS setup.
