export const toTitleCase = (str?: string | null) => {
  if (!str || typeof str !== 'string') return ''

  return str
    .toLowerCase()
    .split(' ')
    .map(word =>
      word ? word.charAt(0).toUpperCase() + word.slice(1) : ''
    )
    .join(' ')
}



export const generateUUID=(): string => {
  // Generate random UUID v4
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0;
    const value = char === 'x' ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

