import { SMTPServer } from "smtp-server";
import { spawn } from "node:child_process";
import { writeFileSync, rmSync, cpSync } from "node:fs";
rmSync("test-results/mail.txt", { force: true });
const smtp = new SMTPServer({
  disabledCommands: ["AUTH", "STARTTLS"],
  onData(stream, _, cb) {
    let body = "";
    stream.on("data", (c) => (body += c));
    stream.on("end", () => {
      writeFileSync("test-results/mail.txt", body);
      cb();
    });
  },
});
smtp.listen(18772, "127.0.0.1");
cpSync("public", ".next/standalone/public", { recursive: true });
cpSync(".next/static", ".next/standalone/.next/static", { recursive: true });
const child = spawn(process.execPath, [".next/standalone/server.js"], {
  stdio: "inherit",
  env: {
    ...process.env,
    PORT: "18773",
    HOSTNAME: "127.0.0.1",
    SITE_URL: "http://127.0.0.1:18773",
    SMTP_HOST: "127.0.0.1",
    SMTP_PORT: "18772",
    SMTP_USER: "",
    SMTP_PASS: "",
    MAIL_TO: "test@example.org",
    MAIL_FROM: "web@example.org",
  },
});
process.on("SIGTERM", () => {
  child.kill();
  smtp.close();
});
