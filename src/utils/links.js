const URL_PATTERN = /(https?:\/\/[^\s<>"']+)/gi;

const isWebUrl = (value) => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

export const splitLinks = (text) =>
  text.split(URL_PATTERN).map((part, i) => ({ part, isLink: i % 2 === 1 && isWebUrl(part) }));
