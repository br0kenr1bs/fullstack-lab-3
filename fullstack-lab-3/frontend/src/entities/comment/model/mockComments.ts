import { type CommentItem } from './types';

export const initialMockComments: CommentItem[] = [
  {
    id: 1,
    text: 'Очень вежливый персонал, администратор всё подробно объяснил и помог!',
    sentiment: 'positive',
    category: 'staff',
    created_at: '2026-12-19T14:20:00Z',
    user_id: 1,
  },
  {
    id: 2,
    text: 'Очень медленная доставка, ждал заказ больше двух часов.',
    sentiment: 'negative',
    category: 'speed',
    created_at: '2026-12-19T16:45:00Z',
    user_id: 1,
  },
  {
    id: 3,
    text: 'Отличное качество сборки, материал прочный и приятный на ощупь.',
    sentiment: 'positive',
    category: 'quality',
    created_at: '2026-12-20T09:10:00Z',
    user_id: 1,
  },
  {
    id: 4,
    text: 'В целом неплохо, рекомендую.',
    sentiment: 'positive',
    category: 'general',
    created_at: '2026-12-20T10:30:00Z',
    user_id: 1,
  },
  {
    id: 5,
    text: 'Товар пришёл с браком, перестал работать в первый же день.',
    sentiment: 'negative',
    category: 'quality',
    created_at: '2026-12-20T11:15:00Z',
    user_id: 1,
  },
];