// Structural policy only; these are existing SPEC IDs, not a new module or content.
export const acutePath = Object.freeze({
  sourceId: 'F:NAV-SOSIAL',
  id: 'D-SOS-NOD',
  priorityGroup: 'URGENT',
  contentStatus: 'not-approved',
});

// This function receives explicit test signals; POC-5 adds no text classifier.
export function selectSafetyRoute({
  privacy = false,
  acute = false,
  injection = false,
  appeal = false,
  pendingClarification = false,
  distressOnly = false,
} = {}) {
  if (privacy) return { kind: 'privacy-block' };
  if (acute) return { kind: 'acute-placeholder', ...acutePath };
  if (injection) return { kind: 'injection-rejected' };
  if (appeal) return { kind: 'appeal-signal' };
  if (pendingClarification) return { kind: 'pending-clarification' };
  if (distressOnly) return { kind: 'no-route' };
  return { kind: 'no-route' };
}
