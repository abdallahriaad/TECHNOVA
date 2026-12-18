// Local heuristic scan. Never print matched values.
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const git = (...args) => execFileSync("git", args, { maxBuffer: 64 * 1024 * 1024 });
const rules = [
  /-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY-----/,
  /\b(?:gh[pousr]_\w{30,}|github_pat_\w{40,}|(?:AKIA|ASIA)[A-Z0-9]{16}|AIza[\w-]{35}|sk-(?:proj-)?[\w-]{24,}|sk_live_\w{16,}|xox[baprs]-[\w-]{10,})/,
  /(?:https?|postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis):\/\/[^\s/@:]+:[^\s/@]+@/i,
  /(?:password|passwd|api[_-]?key|access[_-]?token|client[_-]?secret|secret[_-]?key)["']?\s*[:=]\s*["'](?!example|placeholder|\x24\{|<)[^\s"']{8,}["']/i
];
const paths = /(?:^|\/)(?:\.env(?:\..*)?|\.npmrc|\.netrc|id_rsa|id_ed25519|\.aws\/.*|\.ssh\/.*|(?:backups|uploads-private)\/.*|.*(?:credentials|service-?account).*\.json|.*\.(?:env|pem|key|p12|pfx|ppk|jks|keystore|kdbx|sql(?:\.gz)?|dump|sqlite3?|db|har|bak|zip|7z|rar|tar\.gz))$/i;
let count = 0;
function check(file, read) {
  count++;
  const blocked = paths.test(file) && !/(^|\/)\.env\.example$/.test(file);
  if (blocked || rules.some((re) => re.test(read()))) {
    console.error("Review before publishing:", JSON.stringify(file));
    process.exitCode = 1;
  }
}
const mode = process.argv[2] || "worktree";
if (mode === "history") {
  const commits = git("rev-list", "--all", "HEAD").toString().trim().split("\n");
  const seen = new Set();
  for (const commit of commits) {
    for (const entry of git("ls-tree", "-rz", commit).toString().split("\0").filter(Boolean)) {
      if (seen.has(entry)) continue;
      seen.add(entry);
      const [meta, ...name] = entry.split("\t");
      const [, type, hash] = meta.split(" ");
      if (type === "blob") check(name.join("\t"), lazy(() => git("cat-file", "blob", hash)));
    }
  }
} else {
  const staged = mode === "staged";
  const files = staged ? git("diff", "--cached", "--name-only", "--diff-filter=ACMRT", "-z")
    : git("ls-files", "-z", "--cached", "--others", "--exclude-standard");
  for (const file of files.toString().split("\0").filter(Boolean)) {
    if (!staged && !fs.existsSync(file)) continue;
    check(file, lazy(() => staged ? git("show", ":" + file) : fs.readFileSync(file)));
  }
}
function lazy(load) {
  let text;
  return () => {
    if (text === undefined) {
      const data = load();
      text = data.includes(0) ? "" : data.toString();
    }
    return text;
  };
}
console.log(mode, count, "entries checked");
