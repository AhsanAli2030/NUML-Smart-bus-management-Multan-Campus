const W = 85.6;
const H = 53.98;

export async function cardPdf(front: HTMLElement, back: HTMLElement, name: string): Promise<void> {
  const [{ toPng }, { jsPDF }] = await Promise.all([import('html-to-image'), import('jspdf')]);
  await document.fonts?.ready;
  const shot = (el: HTMLElement) => toPng(el, { pixelRatio: Math.max(2, 1650 / el.offsetWidth), cacheBust: false });
  const a = await shot(front);
  const b = await shot(back);
  const pdf = new jsPDF({ unit: 'mm', format: [H, W], orientation: 'landscape', compress: true });
  pdf.setProperties({ title: `NUML bus card ${name}`, author: 'NUML Multan Campus, Transport Department' });
  pdf.addImage(a, 'PNG', 0, 0, W, H, undefined, 'SLOW');
  pdf.addPage([H, W], 'landscape');
  pdf.addImage(b, 'PNG', 0, 0, W, H, undefined, 'SLOW');
  pdf.save(`NUML-bus-card-${name}.pdf`);
}
