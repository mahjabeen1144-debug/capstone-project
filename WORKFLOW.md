Introduction
In this assignment, I explored the impact of prompt engineering by comparing a "Lazy" approach to a structured, "Precise" approach when building a User Profile Settings form in React. The goal was to understand how architectural planning and iterative feedback improve code quality, accessibility, and maintainability.

Comparison of Results
The "Lazy" approach involved a single-sentence prompt: "Build a settings form for a user profile in React." The output was functional but lacked production-ready features. It missed comprehensive validation logic and did not include accessibility best practices, such as ARIA labels or focus management.

In contrast, the "Precise" approach utilized an iterative "explore-plan-code" workflow. By providing specific constraints—such as requiring React Hook Form, Zod schema validation, and keyboard accessibility—the AI generated a robust, scalable component. The precise version included a clear submission flow, error handling, and a dedicated testing strategy, which were entirely absent in the lazy version.

AI Mistakes Caught
During the lazy round, the AI failed to implement proper error messaging for input fields, which would have led to a poor user experience. It also generated a basic UI that was not screen-reader friendly. In the precise round, the "plan-first" requirement allowed me to catch architectural oversights early. For example, I identified that the initial plan needed a toast-style success message to provide better user feedback, which the AI incorporated seamlessly before writing any code.

Workflow Reflection
This experiment highlights that AI is a collaborator, not just a code generator. A lazy prompt yields generic code, whereas a precise prompt—combined with a structured planning phase—leads to professional, testable, and maintainable software. Adopting this "explore-plan-code" loop is essential for modern software engineering, as it ensures that the technical foundation is solid before implementation begins.