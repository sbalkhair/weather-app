---
applyTo: "**"
---

- **Define Component Usage:**

  - Specify which Shadcn components are available and how they should be used in different contexts (e.g., "use `Button` for actions," "use `Input` for form fields").
  - Outline common patterns or combinations of components (e.g., "a `Card` containing a `Heading` and `Paragraph`").

- **Map Prompts to Components:**

  - Establish a clear mapping between natural language prompts or design requirements and the corresponding Shadcn components. For instance, a prompt like "create a login form" might trigger the use of `Input`, `Button`, and potentially `Card` components.

- **Specify Component Properties and Variations:**

  - Detail how component properties (e.g., `variant`, `size`, `color` for `Button`) should be determined based on prompt details or design specifications.
  - Define rules for handling different states (e.g., disabled buttons, error states for inputs).

- **Layout and Structure Guidance:**

  - Provide rules for arranging components within a layout, often leveraging Tailwind CSS classes or other styling conventions.
  - Define common layout patterns (e.g., "a two-column layout," "a responsive grid").

- **Integration with Design Tokens and Theming:**

  - Ensure rules account for your design system's tokens and theming, potentially by referencing a `registry.json` file that contains your custom theme and CSS variables.

- **Error Handling and Fallbacks:**

  - Include rules for handling cases where a direct component match isn't found or when the AI needs to make an informed decision about component selection.

- **Iterative Refinement:**

  - MCP rules are often refined iteratively based on the output of the AI and the desired UI results. Test prompts and adjust rules to improve the accuracy and quality of the generated UI.
