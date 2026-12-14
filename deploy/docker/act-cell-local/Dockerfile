FROM node:22-alpine
RUN apk add --no-cache curl
LABEL org.opencontainers.image.title="act-cell-local"
LABEL org.opencontainers.image.description="Blekline local act cell runner (job-only, no warm pool)"
WORKDIR /work
COPY local-runner.sh /local-runner.sh
RUN chmod +x /local-runner.sh
ENTRYPOINT ["/bin/sh", "/local-runner.sh"]