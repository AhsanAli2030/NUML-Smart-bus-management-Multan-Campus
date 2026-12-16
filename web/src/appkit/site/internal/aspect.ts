export function aspectRatio(aspect: string | number | undefined): string {
  const text = String(aspect ?? '').trim().replace(/\s*[:/]\s*/, ' / ');
  return /^\d+(\.\d+)?( \/ \d+(\.\d+)?)?$/.test(text) && parseFloat(text) > 0 ? text : '4 / 3';
}
