FROM node:22-alpine
RUN apk add --no-cache curl

ARG BLEKLINE_OSS_SOURCE=https://github.com/Blekline/blekline-oss
ARG BLEKLINE_OSS_REV=unknown

LABEL org.opencontainers.image.title="act-cell-local"
LABEL org.opencontainers.image.description="Blekline local act cell runner (job-only, no warm pool)"
LABEL org.opencontainers.image.source="${BLEKLINE_OSS_SOURCE}"
LABEL org.opencontainers.image.revision="${BLEKLINE_OSS_REV}"
LABEL org.opencontainers.image.documentation="https://app.blekline.com/docs/local-cell"
LABEL org.opencontainers.image.licenses="Apache-2.0"
LABEL org.opencontainers.image.vendor="Blekline"

WORKDIR /work
COPY local-runner.sh /local-runner.sh
RUN chmod +x /local-runner.sh
ENTRYPOINT ["/bin/sh", "/local-runner.sh"]