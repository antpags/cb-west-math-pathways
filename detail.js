const readinessChecks = document.querySelectorAll('[data-readiness] input[type="checkbox"]');
const readinessNumber = document.querySelector('#readiness-number');
const readinessMessage = document.querySelector('#readiness-message');

function updateReadiness() {
  if (!readinessNumber) return;
  const checked = [...readinessChecks].filter(item => item.checked).length;
  readinessNumber.textContent = `${checked}/${readinessChecks.length}`;
  readinessMessage.textContent = checked === readinessChecks.length
    ? 'All conversation starters are checked. Confirm the official prerequisite with the teacher or counselor.'
    : checked >= Math.ceil(readinessChecks.length / 2)
      ? 'Several readiness indicators are present. Use the remaining items to guide a teacher conversation.'
      : 'This is a planning prompt, not a rejection. Discuss the unchecked areas before making the request.';
}
readinessChecks.forEach(item => item.addEventListener('change', updateReadiness));
updateReadiness();

document.querySelectorAll('[data-share-page]').forEach(button => button.addEventListener('click', async () => {
  const data = { title: document.title, text: document.querySelector('meta[name="description"]')?.content || '', url: location.href };
  try {
    if (navigator.share) await navigator.share(data);
    else {
      await navigator.clipboard.writeText(location.href);
      button.textContent = 'Link copied';
      setTimeout(() => button.textContent = 'Share course', 2000);
    }
  } catch (error) {
    if (error.name !== 'AbortError') button.textContent = 'Copy the page address';
  }
}));
