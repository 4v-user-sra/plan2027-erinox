import { winsSectionData } from '../data';
import { FadeIn } from './FadeIn';
import { Award, Search } from 'lucide-react';

export function WinsSection() {
  const { creatives, searchHighlight } = winsSectionData;

  return (
    <section
      id="vitorias-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-transparent text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {winsSectionData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-14">
            {winsSectionData.subtitle}
          </p>
        </FadeIn>

        {/* 3-column grid of winning creatives */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-10">
          {creatives.map((item, idx) => (
            <FadeIn
              key={item.id}
              delay={0.05 + idx * 0.05}
              className="bg-brand-surface/92 border border-brand-gold/25 rounded-[14px] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4 pb-3 border-b border-brand-gold/15">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-gold">
                    {item.badge}
                  </span>
                  <span className="text-lg font-heading font-bold text-brand-gold-light tabular-nums">
                    {item.statLabel}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-heading font-bold text-brand-ivory mb-4">
                  {item.title}
                </h3>

                <div className="mb-6 rounded-[10px] border border-brand-gold/20 bg-brand-black/90 p-4">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-gold/75 mb-2">
                    <Search className="w-3 h-3" />
                    <span>Google Pesquisa</span>
                  </div>
                  <p className="text-sm text-brand-ivory/80 leading-relaxed">
                    {item.adCopy}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-4 border-t border-brand-gold/15">
                {item.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex flex-col gap-0.5 text-sm"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-ivory/60">
                      {metric.label}
                    </span>
                    <span className="font-heading font-bold tabular-nums text-brand-gold-light leading-snug">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Google Search Performance Table */}
        <FadeIn delay={0.18}>
          <div className="bg-brand-surface/92 border border-brand-gold/30 rounded-[16px] p-7 md:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-2">
              <Award className="w-4 h-4 text-brand-gold" />
              <span>{searchHighlight.eyebrow}</span>
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-ivory mb-5">
              {searchHighlight.title}
            </h3>

            <div className="overflow-x-auto border-t border-brand-gold/15 pt-4">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-brand-gold/20 text-[11px] uppercase tracking-[0.16em] text-brand-gold">
                    <th className="py-3 pr-4 font-bold">Campanha</th>
                    <th className="py-3 px-4 font-bold">Cliques / Impr.</th>
                    <th className="py-3 px-4 font-bold">CTR</th>
                    <th className="py-3 px-4 font-bold">Custo por conversão</th>
                    <th className="py-3 pl-4 font-bold">Conversões</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-gold/10 text-sm tabular-nums">
                  {searchHighlight.rows.map((row) => (
                    <tr key={row.campaign} className="hover:bg-brand-gold/[0.04] transition-colors">
                      <td className="py-3.5 pr-4 font-medium text-brand-ivory">{row.campaign}</td>
                      <td className="py-3.5 px-4 text-brand-ivory/85">{row.clicksImpr}</td>
                      <td className="py-3.5 px-4 text-brand-ivory/85">{row.ctr}</td>
                      <td className="py-3.5 px-4 font-semibold text-brand-gold">{row.costPerConversion}</td>
                      <td className="py-3.5 pl-4 font-heading font-bold text-brand-gold-light">
                        {row.conversions}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
