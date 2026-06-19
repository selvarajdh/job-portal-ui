const PROTECTED = [".env", "package-lock.json", ".git/"];

let raw = "";
process.stdin.on("data", chunk => raw += chunk);
process.stdin.on("end", () => {
	let data;
	try { data = JSON.parse(raw); } catch { process.exit(0); }

	const filePath = (data.tool_input || {}).file_path || "";

	for (const pattern of PROTECTED) {
		if (filePath.includes(pattern)) {
			process.stderr.write(
				`Blocked: '${filePath}' matches protected pattern '${pattern}'.\n`
			);
			process.exit(2);
		}
	}

	process.exit(0);
});
