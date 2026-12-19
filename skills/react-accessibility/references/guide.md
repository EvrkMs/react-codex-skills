# react-accessibility decision guide
## Failure and repair
A clickable div has no native keyboard contract. Replace with button; set type inside forms. A modal needs initial focus, contained navigation, Escape where applicable, inert surroundings and focus restoration to a valid target.

## Acceptance
Walk forward and backward without a mouse. Check zoom, visible focus, contrast and announcements. Report axe findings and manual assistive technology coverage separately.
Record observed failures separately from hypothetical risks. If a check cannot run, name the missing prerequisite and do not claim a pass.

## Procedure
For invalid submit check the accessible label, aria-invalid and the association with error text. Move focus to the first failing field or an actionable summary. Avoid duplicate announcements from several live regions. For modal close restore the trigger if mounted, otherwise a logical next control. Keyboard checks should include reverse order and no trap outside intentional modal containment. Test with assistive technology before claiming announcements.
