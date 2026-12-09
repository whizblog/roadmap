import { loadPosts } from '../../lib/whiz.mjs';
import { validateEntries } from '../../lib/model.mjs';
export const starter = 'roadmap',
  title = 'Roadmap',
  description =
    'A public roadmap rendered as a four-column board with feature detail dialogs.';
let pending;
export const getPosts = () =>
  (pending ??= loadPosts(starter, { ...process.env, ...import.meta.env }).then(
    validateEntries,
  ));
export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
