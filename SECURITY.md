# Security

Only the proxy should be internet-facing. Keep Docker access restricted to administrators. Caddy replaces the client address header. Do the same at any replacement proxy. Do not trust arbitrary forwarded IPs. The app allows eight attempts per source over 870 seconds, drops expired counters every 30 seconds and bounds the map. Counters reset on restart. Shared corporate IPs may encounter the limit. Add provider-side abuse controls if traffic warrants them.

Caddy and the handler cap the form at 16 KiB. Same-origin POST, a honeypot, length limits, allowlists and control-character checks precede plain-text SMTP. The envelope and subject are server configured. The only user header is a validated reply address. TLS is required outside the loopback test fixture. Avoid adding request body or mail transport debugging to logs.

The CSP uses nonces for scripts and permits inline styling for framework rendering. Frame embedding, plugins and off-origin form actions are blocked. HSTS applies to the host without preload. Test certificates before enabling production traffic.

Keep .env mode 600 outside version control. Protect backups, rotate credentials after suspected exposure and review provider logs. Report issues privately to the repository owner without including customer records. Run npm audit and Trivy for web and proxy updates. Rebuild regularly for base image patches. Version tags can move. Record image IDs and approved Git SHAs at release.
