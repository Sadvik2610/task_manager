import { dbPromise } from '../db/database.js';

export async function getInsights() {
  const db = await dbPromise;
  const totalOpenRow = await db.get(`SELECT COUNT(*) as count FROM tasks WHERE status='Open'`);
  const totalOpen = totalOpenRow.count || 0;
  const dueSoonRow = await db.get(`SELECT COUNT(*) as count FROM tasks WHERE status='Open' AND date(due_date) <= date('now','+3 day')`);
  const dueSoon = dueSoonRow.count || 0;
  const priorities = await db.all(`SELECT priority, COUNT(*) as count FROM tasks GROUP BY priority`);

  const priorityDistribution = { Low: 0, Medium: 0, High: 0 };
  let totalCount = 0;
  for (const p of priorities) {
    priorityDistribution[p.priority] = p.count;
    totalCount += p.count;
  }

  const summary = generateInsightString({ totalOpen, dueSoon, priorityDistribution, totalCount });
  return { totalOpen, dueSoon, priorityDistribution, totalCount, summary };
}

function generateInsightString({ totalOpen, dueSoon, priorityDistribution, totalCount }) {
  if (totalOpen === 0) return "All tasks are completed. Great job!";

  const highCount = priorityDistribution.High || 0;
  const highRatio = totalCount ? (highCount / totalCount) * 100 : 0;

  let insight = `You have ${totalOpen} open task${totalOpen > 1 ? 's' : ''}.`;
  if (dueSoon > 0) insight += ` ${dueSoon} of them are due within 3 days.`;
  if (highRatio > 50) insight += ` A majority of tasks (${Math.round(highRatio)}%) are High priority — consider focusing on those first.`;
  else if (highRatio > 0) insight += ` ${highCount} are High priority.`;

  return insight;
}
