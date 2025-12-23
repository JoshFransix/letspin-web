const EXPIRE_TIME = 1 * 60 * 60 * 1000;

function isExpire(inputDate) {
  const currentDate = new Date();

  const hoursAgo = new Date(currentDate.getTime() - EXPIRE_TIME);

  return inputDate > hoursAgo;
}

export function getItemNoExpired(key) {
  const data = sessionStorage.getItem(key);
  if (data === null) return null;

  const parsed = JSON.parse(data);

  const date = new Date(parsed.date);
  if (isExpire(date)) return null;

  return parsed.data;
}

export function setItemExpirable(key, item) {
  sessionStorage.setItem(
    key,
    JSON.stringify({
      date: new Date(),
      data: item,
    })
  );
}
