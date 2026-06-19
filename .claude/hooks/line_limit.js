import { readFileSync } from "fs";

const LINE_LIMIT = 50;

let raw = "";
process.stdin.on("data", chunk => raw += chunk);
process.stdin.on("end", () => {
	let data;
	try { data = JSON.parse(raw); } catch { process.exit(0); }

	const toolName = data.tool_name || "";
	if (!["Write", "Edit"].includes(toolName)) process.exit(0);

	const inp = data.tool_input || {};
	let filepath = "", content = null;

	if (toolName === "Write") {
		filepath = inp.file_path || "";
		content = inp.content || "";
	} else {
		filepath = inp.file_path || "";
		try {
			const current = readFileSync(filepath, "utf-8");
			content = current.replace(inp.old_string || "", inp.new_string || "");
		} catch {
			process.exit(0);
		}
	}

	if (!content) process.exit(0);

	const lines = content.split("\n").length;
	if (lines > LINE_LIMIT) {
		process.stderr.write(
			`Blocked: '${filepath}' would be ${lines} lines (limit: ${LINE_LIMIT}).\n` +
			`Split it into smaller, focused modules before writing.\n`
		);
		process.exit(2);
	}

	process.exit(0);
});
