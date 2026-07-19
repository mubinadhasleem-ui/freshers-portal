/**
 * Formatting utilities for timestamps and string manipulation across portal displays.
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

export const truncateText = (text, characterLimit = 120) => {
  if (!text || text.length <= characterLimit) return text;
  return `${text.substring(0, characterLimit)}...`;
};