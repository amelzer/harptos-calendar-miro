import { formatHarptosDate, gregorianToHarptos } from './harptos.js';

function assertMiroApi() {
  if (!globalThis.miro || !globalThis.miro.board) {
    throw new Error('Miro SDK not available in this context');
  }
}

function toDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid date: ${value}`);
  }
  return date;
}

function buildCardText(title, startDate, endDate, drYear) {
  const startHarptos = formatHarptosDate(gregorianToHarptos(startDate, drYear));
  const endHarptos = formatHarptosDate(gregorianToHarptos(endDate, drYear));
  return `${title}\n${startHarptos} → ${endHarptos}`;
}

async function createHarptosTimelineCard({ title, start, end, drYear }) {
  assertMiroApi();

  const startDate = toDate(start);
  const endDate = toDate(end);

  if (endDate < startDate) {
    throw new Error('End date must be on or after start date');
  }

  const safeTitle =
    typeof title === 'string' && title.trim().length > 0 ? title.trim() : 'Untitled Event';
  const cardTitle = buildCardText(safeTitle, startDate, endDate, drYear);

  await miro.board.createCard({
    title: cardTitle,
    x: 0,
    y: 0,
    style: {
      cardTheme: '#fef6db',
    },
  });
}

function wireForm() {
  if (typeof document === 'undefined') {
    return;
  }

  const form = document.getElementById('timeline-form');
  const status = document.getElementById('status');

  if (!form || !status) {
    return;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    try {
      await createHarptosTimelineCard({
        title: String(formData.get('title') || ''),
        start: String(formData.get('start')),
        end: String(formData.get('end')),
        drYear: Number(formData.get('drYear')),
      });
      status.textContent = 'Timeline card created.';
    } catch (error) {
      status.textContent = `Failed: ${error.message}`;
    }
  });
}

wireForm();

export { buildCardText, createHarptosTimelineCard };
