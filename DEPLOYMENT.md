# Hetzner operations

This guide requires explicit owner authorization before purchasing a server, changing DNS, displacing an existing site or publishing. No workflow deploys this project.

## Decide who owns ports 80 and 443

The existing hawva.io machine has an nginx proxy shared with another application. Do not start the default stack there. Do not stop that proxy. For testing use the isolated loopback commands in TESTING.md. A dedicated VPS is the simplest default production setup. Reuse of the current machine requires a separately reviewed nginx virtual host change, proxy header policy and an override that binds the new proxy only to loopback. Preserve existing DNS records for mail, subdomains and domain verification. Inventory the old release, proxy configuration, persistent data and automation before cutover. Back them up and verify restoration. Coordinate a rollback window and prevent legacy automation from reclaiming the domain.

## Dedicated host

1. Estimate 2 vCPU, 4 GB RAM and 40 GB SSD for on-host builds. Allow extra space for image layers and Go caches. Start with one host. AMD64 was tested. Base images also target ARM64 but validate on hardware before switching.
2. Select Ubuntu 24.04 LTS in Hetzner Cloud. Upload only an SSH public key, attach a cloud firewall and enable backups if approved. Allow TCP 22 only from admin IPs and TCP 80/443 from the internet. Permit outbound DNS, HTTPS and the SMTP submission port. Keep 3000 private. Docker port forwarding can bypass host firewall assumptions.
3. Verify the SSH host key through the console. Create a sudo operator, install their authorized key and test another login before disabling password and direct root login. Keep provider console recovery available. Apply OS updates.
4. Follow [Docker’s Ubuntu apt instructions](https://docs.docker.com/engine/install/ubuntu/) to install the signing key and repository, then run the following as an administrator.

```sh
sudo apt update
sudo apt install git docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo systemctl enable --now docker
sudo docker compose version
```

Use sudo for Docker commands below unless using a dedicated authorized Docker operator. Docker group membership grants effective root access. Use a read-only repository deploy key for the host.

## Configuration

```sh
git clone git@github.com:brittLiban/ediSite.git
cd ediSite
umask 077
cp .env.example .env
chmod 600 .env
```

Set DOMAIN to the bare hostname and SITE_URL to its exact HTTPS origin. Set MAIL_FROM to one verified sender, MAIL_TO to one monitored mailbox and SMTP_HOST, SMTP_USER and SMTP_PASS to provider settings. Quote secrets according to Compose env syntax. Use port 587 for mandatory STARTTLS or 465 for implicit TLS. Verify SPF and DKIM with the provider and review DMARC. Test using synthetic data and verify the inbox, reply address and spam folder. No provider is bundled. Never use a real customer for verification. A failed submission is not queued.

Keep INDEX_SITE=false until publishing is approved and SEO review is complete. GOOGLE_SITE_VERIFICATION is optional. Leave default ports and binding for a dedicated public IPv4 server. Only add an AAAA record after configuring and testing IPv6 listeners and firewall. Lower DNS TTL before cutover if authorized. Point the A record at the server. Check that CAA permits certificate issuance. Caddy uses automatic HTTPS for the configured domain, redirects HTTP and stores certificates in its data volume. No www hostname is assumed.

## Launch after approval

```sh
docker compose config --quiet
docker compose up -d --build
docker compose ps
docker compose logs --tail=80 web caddy
curl -fsS https://hawva.io/health
curl -I http://hawva.io/
curl -I https://hawva.io/
```

Replace the hostname in checks if configured differently. Verify HTTP redirect, certificate chain, canonical hostname, navigation, indexing flags and actual consultation delivery. Confirm old app and mail subdomains still work. Check disk use and certificate renewal logs routinely.

## Update and rollback

Record the current SHA with git rev-parse HEAD. Back up .env, Caddyfile, Compose file and TLS volumes. Record image IDs and export the working images to protected storage before changing versions.

```sh
docker compose images
docker image save $(docker compose images -q) | gzip > /secure/previous-images.tar.gz
git fetch origin
git switch --detach APPROVED_COMMIT_SHA
docker compose up -d --build --wait
```

Use a real reviewed SHA and a precreated protected directory. If validation fails, switch to the prior SHA, restore matching configuration and run the same build command. For exact image recovery load the saved archive, tag recorded image IDs with their original Compose image names and run docker compose up -d --no-build --wait. For domain migration failure return traffic to the verified old origin and check DNS propagation. Keep both origins available through the TTL window.

## Backups and recovery

The web app is stateless. Back up mailbox data separately under the approved retention policy. The following example assumes the default clone directory, project name edisite and a maintenance window. Verify volume names with docker volume ls and docker volume inspect before use. Protect archives like private keys. Encrypt off-host copies and restrict access.

```sh
docker compose stop caddy
for v in edisite_data edisite_config; do
  docker run --rm -v "$v:/src:ro" -v /secure:/backup alpine:3.25 tar czf "/backup/$v.tgz" -C /src .
done
docker compose start caddy
```

For a clean recovery host restore the reviewed Git release and private configuration first. Run docker compose create --build to initialize volumes. With services stopped and empty target volumes, extract each matching archive using the following loop.

```sh
for v in edisite_data edisite_config; do
  docker run --rm -v "$v:/dst" -v /secure:/backup:ro alpine:3.25 tar xzf "/backup/$v.tgz" -C /dst
done
docker compose up -d --wait
```

Retest endpoints, TLS, forms and logs. Never remove production volumes during routine updates. Rehearse on an isolated host before relying on backups.
