# ShortRace Shortener Frontend

Frontend del modulo 5 del parcial ShortRace. Permite crear URLs cortas y usar la ruta
`/short/{codigo}` para mostrar una pantalla de carga antes de redirigir al destino final.

## Requisitos

- Node.js 22+
- Terraform 1.5+
- AWS CLI configurado con el profile `shortrace`

## Variables

Crear un `.env` local tomando `.env.example` como base:

```bash
VITE_SHORTEN_API_URL=https://<shorten-api-id>.execute-api.us-east-1.amazonaws.com/dev
VITE_REDIRECT_API_URL=https://<redirect-api-id>.execute-api.us-east-1.amazonaws.com/dev
```

`VITE_SHORTEN_API_URL` puede apuntar al stage base o directamente a `/shorten`.

## Despliegue Actual

- Frontend CloudFront: `https://d1jhjw98wjovt1.cloudfront.net`
- Shortener API: `https://kexghv30y3.execute-api.us-east-1.amazonaws.com/dev/shorten`
- Redirect API: `https://np8vjmcpg7.execute-api.us-east-1.amazonaws.com/dev`
- Metrics API: `https://j89c7cowge.execute-api.us-east-1.amazonaws.com/prod`
- S3 bucket: `shortrace-shortener-prod-frontend-260317865143`
- CloudFront distribution: `E1F9TEQSO43HU5`

Evidencia de prueba usada:

- `POST /shorten` genero `https://d1jhjw98wjovt1.cloudfront.net/short/1gjind`.
- `HEAD /1gjind` respondio `204 No Content`.
- `HEAD /noexiste123` respondio `404`.
- `GET /1gjind` respondio `302 Location: https://example.com`.
- `GET /stats/1gjind?start_date=2026-05-22&end_date=2026-05-22` respondio metricas con clicks para `2026-05-22`.

## Desarrollo Local

```bash
cmd /c npm install
cmd /c npm run dev
```

## Validacion

```bash
cmd /c npm run check
cmd /c npm run lint
cmd /c npm run test
cmd /c npm run build
```

## Infraestructura

```powershell
$env:AWS_PROFILE="shortrace"
terraform -chdir=terraform init
terraform -chdir=terraform validate
terraform -chdir=terraform apply
terraform -chdir=terraform output
```

Outputs importantes:

- `s3_bucket_name`
- `cloudfront_distribution_id`
- `cloudfront_domain_name`

## Deploy Manual

```powershell
$env:AWS_PROFILE="shortrace"
$env:S3_BUCKET_NAME="<terraform s3_bucket_name>"
$env:CLOUDFRONT_DISTRIBUTION_ID="<terraform cloudfront_distribution_id>"
$env:VITE_SHORTEN_API_URL="<shorten api base>"
$env:VITE_REDIRECT_API_URL="<redirect api base>"
cmd /c npm run deploy
```

## Flujo

1. `/` envia `{ "url": "https://..." }` al servicio `POST /shorten`.
2. El backend responde una URL corta con forma `https://<frontend>/short/{codigo}`.
3. `/short/{codigo}` espera 5 segundos, valida el codigo con `HEAD /{codigo}` y redirige usando `GET /{codigo}`.
4. Si el codigo no existe, se muestra un banner de error al usuario.
