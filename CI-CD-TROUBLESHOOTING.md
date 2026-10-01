# CI/CD Troubleshooting Notes

Yeh guide project ke CI/CD issues, fixes, aur future checklist ko document karti hai.

## Current Setup

### CI: `.github/workflows/ci.yml`

CI run hota hai:

- Pull request targeting `main`
- Push to `main`

CI ke steps:

- `pnpm install --frozen-lockfile`
- `pnpm lint`
- `pnpm exec tsc --noEmit`
- `pnpm build`

### CD: `.github/workflows/cd.yml`

CD `main` par push ke baad:

1. Docker Hub login karta hai.
2. Docker image build aur push karta hai.
3. SSH ke through EC2 par connect karta hai.
4. New image pull karta hai.
5. Purana `todo-app` container stop/remove karta hai.
6. New container ko port `3000` par run karta hai.

## Issues We Faced And Fixes

### 1. pnpm version conflict

Error:

```text
Multiple versions of pnpm specified
```

Cause: pnpm version workflow aur `package.json` dono jagah defined thi.

Fix: CI workflow se `version: 10` remove kiya. Ab workflow `package.json` se exact version leta hai:

```json
"packageManager": "pnpm@10.29.3"
```

Rule: pnpm version ke liye ek hi source of truth rakho.

### 2. Local lint fail hua because dependencies missing thi

Error:

```text
'eslint' is not recognized
node_modules missing
```

Fix:

```bash
pnpm install --frozen-lockfile
```

Uske baad lint, type check, test, aur build pass hue.

### 3. `pnpm test` script missing thi

Fix: `package.json` mein add kiya:

```json
"test": "node --test"
```

Command ab pass hoti hai, lekin currently actual tests nahi hain, isliye result `0 tests` hai.

Rule: Test command pass hona aur actual tests hona alag cheezein hain.

### 4. CI aur Docker mein Node version mismatch

Pehle CI Node `24` use kar raha tha aur Dockerfile Node `20`.

Fix: CI ko Node `20` par align kiya.

Rule: CI, Docker, aur production mein compatible Node versions rakho.

### 5. CI aur CD ka difference

- CI code ko validate karta hai.
- CD Docker image ko Docker Hub par push karke EC2 par deploy karta hai.
- Dockerfile image banane ke instructions deta hai.

## Important Checks

### Docker Hub secret names

CD login ke liye `DOCKER_USERNAME` use karta hai, lekin image tag/push ke liye `DOCKERHUB_USERNAME` use karta hai. Dono secrets configured aur same username ke liye hone chahiye, ya workflow mein ek consistent name use karo.

Required secrets:

- `DOCKER_USERNAME`
- `DOCKER_PASSWORD`
- `DOCKERHUB_USERNAME`
- `SERVER_HOST`
- `SERVER_USERNAME`
- `SERVER_SSH_KEY`

### CI aur CD parallel run hote hain

Dono workflows `main` push par trigger hote hain. CD, CI ke successful hone ka wait nahi karta. Iska matlab CI fail hone par bhi CD deploy attempt kar sakta hai.

Future improvement: CD ko successful CI completion ke baad run karna.

### CI mein test step

`package.json` mein test script hai, lekin current CI workflow mein `pnpm test` step nahi hai. Add karne ke liye:

```yaml
- name: Test
	run: pnpm test
```

## Validation Checklist

- `pnpm install --frozen-lockfile`
- `pnpm lint`
- `pnpm exec tsc --noEmit`
- `pnpm test`
- `pnpm build`
- `docker build -t deployment:test .`
- Docker Hub secret names check karo.
- EC2 par Docker installed hai ya nahi check karo.
- EC2 security group mein port `3000` allowed hai ya nahi check karo.
- Deployment ke baad `docker ps` aur application URL check karo.

## Useful Commands

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm exec tsc --noEmit
pnpm test
pnpm build
docker build -t deployment:test .
docker run --rm -p 3000:3000 deployment:test
```
