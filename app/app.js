import { modules } from './modules.js';
import { acutePath } from './acute-route.js';

const root = document.querySelector('#modules');
const panel = document.querySelector('#panel');
for (const item of modules) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'module';
  button.textContent = item.label;
  button.setAttribute('aria-controls', 'panel');
  button.addEventListener('click', () => {
    document.querySelectorAll('.module').forEach(node => node.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', 'true');
    panel.dataset.module = item.id;
    panel.querySelector('h2').textContent = `${item.label} · ikke faglig godkjent`;
    panel.querySelectorAll('p')[0].textContent = 'Denne modulen er bare et skjelett i POC 5.';
    panel.querySelectorAll('p')[1].textContent = 'Veiledning og faktakort er utelatt til fagkontroll.';
  });
  button.setAttribute('aria-pressed', 'false');
  root.append(button);
}

const acuteButton = document.querySelector('#show-acute');
const acutePlaceholder = document.querySelector('#acute-placeholder');
acuteButton.addEventListener('click', () => {
  acutePlaceholder.hidden = !acutePlaceholder.hidden;
  acuteButton.setAttribute('aria-expanded', String(!acutePlaceholder.hidden));
  acutePlaceholder.dataset.path = acutePath.id;
  acutePlaceholder.dataset.source = acutePath.sourceId;
  acutePlaceholder.dataset.priorityGroup = acutePath.priorityGroup;
});
