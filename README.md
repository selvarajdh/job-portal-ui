https://github.com/anthropics/claude-code-action/blob/main/docs/setup.md

https://code.claude.com/docs/en/overview#native-install-recommended

https://code.claude.com/docs/en/overview#native-install-recommended

https://code.claude.com/docs/en/sub-agents

https://code.claude.com/docs/en/skills

https://code.claude.com/docs/en/hooks-guide

https://code.claude.com/docs/en/hooks-guide#get-notified-when-claude-needs-input

https://code.claude.com/docs/en/mcp

https://playwright.dev/mcp/introduction

http://context7.com/?q=Spring+Boot

https://github.com/ChromeDevTools/chrome-devtools-mcp/

https://code.claude.com/docs/en/overview#web

https://code.claude.com/docs/en/skills#frontmatter-reference

https://platform.claude.com/oauth/code/callback?code=fuG7jm5Hs1XqgRTMljpFkQVILFUc0xgV9sQfR9SM4PFmbrNk&state=YcMv7VMoFl0EE0YCxn8jmn87zmDkRiVqUV8fjaJGo1A

https://github.com/eazybytes/job-portal-ui/tree/skills

https://github.com/calcom/cal.diy/blob/main/AGENTS.md

https://claude.ai/new#settings/general

https://code.claude.com/docs/en/scheduled-tasks

http://localhost:5173/

Agents:

https://code.claude.com/docs/en/sub-agents

1) Create Sub Agent
Use this agent when investigating and resolving complex bugs, runtime errors, or unexpected behavior in the codebase. Trigger this agent for: broken features, console errors, React rendering issues, context/state bugs (AuthContext, JobContext, ThemeContext, etc.), routing problems with React Router, localStorage inconsistencies, mock data/service layer issues, or any situation where the root cause is non-obvious and requires systematic debugging.

2) Execute the sub agent with this command
@"bug-investigator" I keep getting Invalid email or password on the login page. Debug this issue in the background and submit a report to me on your findings and fix recommendation 

3) Create Sub Agent
Use this agent when you need to evaluate recently written or modified code against coding standards, best practices, conventions, and maintainability criteria. This includes reviewing naming conventions, code structure and design patterns, exception handling, logging and documentation quality, and general best practices

4) Create Sub Agent
Use this agent when code has been written or modified and needs to be reviewed for performance issues. This includes reviewing new functions, refactored code, data-fetching logic, loops, or any code that interacts with APIs, databases, or large data sets. The agent focuses exclusively on performance concerns - not style, correctness, or architecture.

5) Create Sub Agent
Use this agent when code changes involve authentication, authorization, data handling, user input processing, dependency additions, or any security-sensitive areas. Also use proactively after writing code that handles credentials, tokens, API Keys, user sessions, role-based access, form inputs, database queries, or external service integrations.


6) Prompt in cluade

@src/components/ Do a complete review of the code present in this. The review should cover Coding Standards, Performance and Security


Agent Teams:
https://code.claude.com/docs/en/agent-teams

Agent teams let you coordinate multiple Claude Code instances working together. One session acts as the team lead, coordinating work, assigning tasks, and synthesizing results. Teammates work independently, each in its own context window, and communicate directly with each other.

Subagents only report results back to the main agent and never talk to each other. In agent teams, teammates share a task list, claim work, and communicate directly with each other.


{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}

PROMPT:

Create an agent team to review the job portal codebase for bugs. Spawn three teammates:                 

- A security-reviewer focused on auth, credentials, and localStorage security in src/context/AuthContext.jsx and src/pages/Register.jsx                         
- A bug-investigator tracing the employer job application flow through src/context/JobContext.jsx and src/services/jobApplicationService.js                                - A coding-standards-reviewer checking that data mutations in JobContext (postJob, updateJob, deleteJob) stay consistent between React state and localStorage
                                                                                                     
Have each teammate report their findings. Prepare a report. Don't make any changes
