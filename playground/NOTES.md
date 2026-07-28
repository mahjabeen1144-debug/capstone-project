# Notes: Custom Components vs. Shadcn/UI

1. **Focus Management & Trapping:** Hand-built modals require manual event listeners for `Escape` and focus handling, whereas Shadcn (via Radix UI primitives) automatically traps focus within the modal and restores it to the trigger element upon closing.
2. **Keyboard Navigation & Roving TabIndex:** Custom tab components require explicit arrow key event handlers, while Shadcn manages roving focus and accessibility states out of the box.