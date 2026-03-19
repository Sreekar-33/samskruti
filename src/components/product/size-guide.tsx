'use client';

import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface SizeGuideProps {
  category: 'men' | 'women';
}

interface SizeRow {
  size: string;
  chest: string;
  waist: string;
  length: string;
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const menSizes: SizeRow[] = [
  { size: 'S', chest: '36', waist: '30', length: '27' },
  { size: 'M', chest: '38', waist: '32', length: '28' },
  { size: 'L', chest: '40', waist: '34', length: '29' },
  { size: 'XL', chest: '42', waist: '36', length: '30' },
];

const womenSizes: SizeRow[] = [
  { size: 'S', chest: '32', waist: '26', length: '25' },
  { size: 'M', chest: '34', waist: '28', length: '26' },
  { size: 'L', chest: '36', waist: '30', length: '27' },
  { size: 'XL', chest: '38', waist: '32', length: '28' },
];

const headers = ['Size', 'Chest (in)', 'Waist (in)', 'Length (in)'];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function SizeGuide({ category }: SizeGuideProps) {
  const rows = category === 'men' ? menSizes : womenSizes;

  return (
    <div>
      <h3 className="font-serif text-xl text-white mb-1">Size Guide</h3>
      <p className="text-sm text-[#8A8A8A] mb-6">
        All measurements are in inches. For the best fit, measure your body and
        compare with the chart below.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              {headers.map((h) => (
                <th
                  key={h}
                  className="bg-[#C9A84C]/20 text-[#D4AF37] font-sans font-semibold uppercase tracking-wider px-4 py-3 text-left first:rounded-tl last:rounded-tr border-b border-[#C9A84C]/30"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.size}
                className={cn(
                  'border-b border-[#333] transition-colors hover:bg-white/[0.03]',
                  i === rows.length - 1 && 'border-b-0',
                )}
              >
                <td className="px-4 py-3 font-semibold text-white">
                  {row.size}
                </td>
                <td className="px-4 py-3 text-[#8A8A8A]">{row.chest}</td>
                <td className="px-4 py-3 text-[#8A8A8A]">{row.waist}</td>
                <td className="px-4 py-3 text-[#8A8A8A]">{row.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
