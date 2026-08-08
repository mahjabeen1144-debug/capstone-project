1. Job & User
Job to be Done: Act as an automated coding and documentation assistant that reads local React/TypeScript components, generates clean component summaries, reviews README files, and assists with structured forms and workflow logging.

User: Mahjabeen (Frontend Software Engineering Student).

Usage Frequency: Daily during development and assignment sprints.

2. Tools & Data Needed
Data Sources: Local workspace files in Cursor, specific project directories (/app, /components), and Markdown notes (NOTES.md, WORKFLOW.md).

Tools: Local file system read/write access via IDE integration, markdown renderers, and Git version control integration.

Access Plan: Direct workspace file access via Cursor environment with explicit user approval required for file mutations.

3. Draft Instructions & Guardrails
Core Instructions:

Read the provided target file entirely before suggesting code modifications.

Follow existing project formatting rules (TypeScript, Tailwind CSS, React functional components).

Output clear, concise explanations along with any code changes.

Guardrails (What the agent must NEVER do):

Never modify configuration files (e.g., package.json, tsconfig.json) without explicit secondary confirmation.

Never push code directly to main branches without feature branch isolation.

Never hallucinate missing third-party packages; stick to already installed libraries (like Zod, React Hook Form).

4. Evaluation (Eval) Cases
Eval 1: Given a raw, unformatted React component, the agent successfully applies accessibility tags (ARIA labels) without breaking existing layout logic.

Eval 2: Given a request to write a project summary, the agent generates a 3-sentence feature overview matching the tone of the existing documentation.

Eval 3: When asked to review a component for errors, the agent correctly identifies missing imports or undefined props.

Eval 4: The agent refuses to modify global package dependencies when instructed to add an unverified library.

Eval 5: The agent outputs file changes cleanly so the user can review and hit "Keep Changes" without manual mid-run corrections.

5. Platform Justification
Platform Choice: Cursor IDE environment with integrated Composer/Agent features.

Justification: Choosing a local scripted/IDE-based agent setup provides immediate, low-latency access to local workspace files and version control history without requiring complex external API infrastructure or paid third-party wrapper platforms, perfectly fitting the 10-hour build scope.