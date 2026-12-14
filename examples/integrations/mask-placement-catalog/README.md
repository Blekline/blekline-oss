# Mask placement catalog (integration pattern)

**Tier:** example (pattern only)

## Platform path

Use with [runtime policy](https://app.blekline.com/docs/runtime-policy) and hosted or sidecar [workflows and runs](https://app.blekline.com/docs/workflows-and-runs) when wiring mask placement for agents.

Shows how **deployment path** (`maskBackend`) and **placement** (`maskPlacement` / `maskProvider`) work together without implying Bedrock or BYO HTTP is live on SaaS until registry flip.

## Defaults (no change for existing installs)

| maskBackend | maskPlacement | NER on hosted `/api/mask` |
|-------------|---------------|---------------------------|
| `local` | `contracts_local` | N/A (hooks use contracts) |
| `hosted` | `blekline_hosted_azure` | Azure Language |
| `sidecar` | `sidecar` | Sidecar `POST /v1/mask` (Azure optional in VPC) |

```bash
npx @blekline/init --mask-backend hosted --mask-provider azure_language
```

## Production path (no Blekline-hosted mask meter)

```bash
npx @blekline/init --mask-backend sidecar --mask-placement sidecar
```

Point hooks at `BLEKLINE_SIDECAR_URL`. Do not call `https://app.blekline.com/api/mask` from cluster agents.

## Comprehend (hosted)

Set workspace preference to `bedrock_comprehend`. Deployment needs `BLEKLINE_COMPREHEND_REGION` (or `AWS_REGION`) and IAM credentials on the control plane or sidecar.

## BYO HTTP

Workspace `mask_customer_http_url` (HTTPS) + optional `mask_customer_http_auth`. Sidecar may use `BLEKLINE_MASK_CUSTOMER_HTTP_URL` instead.

Workspace **Settings** may set `mask_placement_preference` / `mask_provider_preference` for hosted API routing (Platform Team+).

**Docs:** [Mask backends](https://app.blekline.com/docs/introduction/mask-backends) · [AWS Bedrock stack](https://app.blekline.com/docs/integrations/aws-bedrock-stack) (models, not Comprehend NER)