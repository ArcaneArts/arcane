import { createAgent, registerTools, type AgentAction } from '@ui-sdk/react/agent';

/**
 * Browser agents may change only reversible demo state: text in a search or input field,
 * and the choice in a segmented control. Presses, menus, dialogs and anything marked
 * `data-agent-confirm` stay with the person.
 */
const reversible: Record<string, readonly string[]> = {
  input: ['setValue', 'clear'],
  'segmented-control': ['setValue'],
};

/** The one region an agent may act in: the open playground's preview, or the catalog search when no playground is open. */
function activeScope() {
  const playground = document.querySelector<HTMLElement>('.playground-dialog');
  if (playground) return playground.querySelector<HTMLElement>('[role="tabpanel"][data-state="active"] .preview-surface');
  return document.querySelector<HTMLElement>('.topbar [role="search"]');
}

function accessibleName(element: Element) {
  const labelledBy = element.getAttribute('aria-labelledby');
  if (labelledBy) return labelledBy.split(/\s+/).map(id => document.getElementById(id)?.textContent?.trim() ?? '').join(' ').trim();
  return element.getAttribute('aria-label')?.trim() ?? '';
}

/** Checks the element the step names: it must sit in the active scope, be visible, and not be inside a hidden or inert region. */
function inActiveScope(label: string | undefined) {
  const scope = activeScope();
  if (!scope || !label || !scope.checkVisibility()) return false;
  return Array.from(scope.querySelectorAll('[aria-label], [aria-labelledby]')).some(element =>
    accessibleName(element) === label && element.checkVisibility() && !element.closest('[inert], [data-agent-hidden], [aria-hidden="true"]'));
}

export function allowAgentStep(step: AgentAction) {
  if (step.confirm) return false;
  if (!reversible[step.component]?.includes(step.action)) return false;
  return inActiveScope(step.label);
}

export function startAgentBridge() {
  const agent = createAgent({ allow: allowAgentStep });
  return registerTools(agent, { allow: allowAgentStep });
}
