ARG OPENSEARCH_DASHBOARDS_VERSION=latest
FROM opensearchproject/opensearch-dashboards:${OPENSEARCH_DASHBOARDS_VERSION}

USER root

COPY brand-nextsearch.cjs /tmp/brand-nextsearch.cjs

RUN /usr/share/opensearch-dashboards/node/bin/node /tmp/brand-nextsearch.cjs \
    && rm /tmp/brand-nextsearch.cjs

USER 1000
