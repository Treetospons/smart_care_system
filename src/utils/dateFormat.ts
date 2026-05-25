import datetime from '~/libs/datetime';

export const timeAgo = (date: datetime.ConfigType): string => {
  if (typeof date === 'string' && /^\d+$/.test(date)) {
    return datetime.unix(Number(date)).fromNow();
  }
  return datetime(date).fromNow();
};
