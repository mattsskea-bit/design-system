import { cards } from '../demo/catalog.js';
import { example, option, text } from './example.js';
import { action, configureContent, media } from './content.js';

export default { title: 'Content/Cards', tags: ['autodocs'], parameters: { docs: { cardGrid: true } } };

function card(variant, title, description, extra = {}) {
  return example('Card · ' + variant, 'Use inside a responsive grid. The card fills the available column.', {
    title: option(title, 'Card heading.'), description: option(description, 'Supporting text.'), ...extra
  }, (root, args) => {
    configureContent(root, args);
    if (variant === 'stat') text(root, '.ds-card__stat', args.statistic);
  }, () => cards(variant));
}
export const ContentCard = card('content', 'Design foundations', 'Shared typography, spacing and semantic colour.');
export const MediaCard = card('media', 'Nordic landscapes', 'A visual card with an image.', media);
export const StatisticsCard = card('stat', 'Published pages', 'Across active projects', {
  statistic: option('24', 'Formatted statistic, including any units.')
});
export const ActionCard = card('action', 'Start a new project', 'Create a new page from approved building blocks.', action);
