FROM node:22-alpine
RUN apk add --no-cache curl

# GHCR package README links org.opencontainers.image.source (see Blekline/act-cell-local).
ARG BLEKLINE_PACKAGE_SOURCE=https://github.com/Blekline/act-cell-local
ARG BLEKLINE_BUILD_SOURCE=https://github.com/Blekline/blekline-oss
ARG BLEKLINE_OSS_REV=unknown

LABEL org.opencontainers.image.title="act-cell-local"
LABEL org.opencontainers.image.description="Blekline local act cell runner (job-only, no warm pool)"
LABEL org.opencontainers.image.source="${BLEKLINE_PACKAGE_SOURCE}"
LABEL org.opencontainers.image.url="${BLEKLINE_BUILD_SOURCE}/tree/main/deploy/docker/act-cell-local"
LABEL org.opencontainers.image.revision="${BLEKLINE_OSS_REV}"
LABEL org.opencontainers.image.documentation="https://app.blekline.com/docs/local-cell"
LABEL org.opencontainers.image.licenses="Apache-2.0"
LABEL org.opencontainers.image.vendor="Blekline"

WORKDIR /work
COPY local-runner.sh /local-runner.sh
RUN chmod +x /local-runner.sh
ENTRYPOINT ["/bin/sh", "/local-runner.sh"]