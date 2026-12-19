# react-design-system decision guide
## Failure and repair
Independent primary and danger booleans allow contradictions. Use a finite variant union and semantic color tokens. Put domain permissions outside primitives. Specify precedence for consumer handlers, disabled and loading states.

## Acceptance
Render theme and variant matrices. Check computed styles, long labels, high contrast, focus and disabled actions. Flag public prop changes and provide migration examples.
Record observed failures separately from hypothetical risks. If a check cannot run, name the missing prerequisite and do not claim a pass.

## Procedure
Split primitive, semantic and component tokens. For example palette.blue700 maps to action.primary.background, consumed by Button. Supply hover, focus-visible, disabled and forced-color fallbacks. Compose an icon and visible label without duplicate names. A polymorphic link must preserve link semantics. Default generic buttons inside forms to type=button unless submitting explicitly. Test public declarations and runtime DOM together.
