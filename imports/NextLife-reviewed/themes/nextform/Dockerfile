ARG NEXTFORM_BASE_IMAGE=ghcr.io/muratdelen/nextform-core:latest
FROM ${NEXTFORM_BASE_IMAGE}

USER root

COPY nextform.css /opt/nextlife-theme/nextform.css
COPY nextid-sso.js /opt/nextlife-theme/nextid-sso.js
COPY nextid-sso-main.js /opt/nextlife-theme/nextid-sso-main.js
COPY assets/ /opt/nextlife-theme/assets/
COPY replace-branding.sh /opt/nextlife-theme/replace-branding.sh

RUN chmod +x /opt/nextlife-theme/replace-branding.sh \
    && /opt/nextlife-theme/replace-branding.sh

ENTRYPOINT ["node", "--no-node-snapshot", "/opt/nextlife-theme/nextid-sso-main.js"]
CMD []
