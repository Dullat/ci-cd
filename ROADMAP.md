# CI/CD Learning Roadmap (Platform & Cloud Engineering)

Stack: **Node.js** + **Docker** + **GitHub Actions** (No Terraform/Kubernetes required yet).

## Cloud Concept Mapping (AWS vs. GCP)

Most CI/CD architecture is identical across clouds—only the service names and auth endpoints change:

| Concept | AWS (Your Preference) | GCP (Your Company) | Free Sandbox |
| --- | --- | --- | --- |
| Container Registry | **Amazon ECR** | **Artifact Registry** | **GHCR** (`ghcr.io`) |
| Keyless CI Auth | **IAM Role + OIDC** | **Workload Identity Federation** | GitHub `GITHUB_TOKEN` |
| Simple Container Deploy | **ECS Fargate** / **App Runner** | **Cloud Run** | Local Docker |
| Bucket / Artifact Storage | **Amazon S3** | **Cloud Storage (GCS)** | GitHub Actions Artifacts |

---

## Stage 1: Core CI (Current Lab)
- **Files:** `src/app.js`, `src/server.js`, `test/app.test.js`, `Dockerfile`, `.github/workflows/ci.yml`
- **Concepts covered:**
  - PR/push triggers and `concurrency` cancellation
  - Least-privilege `permissions`
  - `npm ci` vs `npm install` (deterministic builds)
  - Job dependencies (`needs: test-and-lint`)
  - Non-root `Dockerfile`, `SIGTERM` graceful shutdown, and GitHub Actions Buildx layer caching

## Stage 2: Registries & Supply Chain Security
- Push versioned images tagged with Git SHA (`${{ github.sha }}`) to **GHCR** or **AWS ECR** (or GCP Artifact Registry).
- Add **Trivy** vulnerability scanning in CI and fail builds on `CRITICAL` CVEs.
- Add secret scanning (e.g., Gitleaks) and `npm audit`.

## Stage 3: Platform Engineering Patterns
- Refactor duplicated pipeline YAML into **reusable workflows** (`workflow_call`) and **composite actions** ("golden paths" for other teams).
- Introduce **GitHub Environments** (`dev` → `staging` → `prod`) with manual approval gates and branch protection.
- Learn **OIDC keyless authentication** (replacing static `AWS_ACCESS_KEY_ID` / GCP JSON key files).

## Stage 4: Continuous Delivery & Next Steps
- **CD without Kubernetes:** Deploy the exact tested SHA image from Stage 2 to **AWS App Runner / ECS** (or **GCP Cloud Run**) and verify `/health` + `APP_VERSION`.
- **Bridge to Infrastructure & K8s later:**
  1. **Terraform / OpenTofu in CI/CD:** `plan` on PR, `apply` on merge.
  2. **Kubernetes + GitOps (Argo CD):** CI updates the image tag in Git; the cluster reconciles automatically.
