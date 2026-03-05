import type { QuickRefData } from '@/lib/getQuickRef';

interface QuickRefPageProps {
  data: QuickRefData;
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <div className="h-5 w-1 rounded-full bg-[#FF9900]" aria-hidden />
      <h2 className="text-sm font-bold text-[#232F3E] uppercase tracking-wider">{title}</h2>
    </div>
  );
}

function QrTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="rounded-xl overflow-hidden border border-[#E2E8F0] shadow-sm">
      {headers.length > 0 && (
        <table className="w-full text-xs">
          <thead>
            <tr style={{ backgroundColor: '#232F3E' }}>
              {headers.map((h, i) => (
                <th key={i} className="px-3 py-2.5 text-left text-white font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFF]'}>
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className="px-3 py-2.5 border-b border-[#EFF2F7]"
                    style={j === 0 ? { color: '#232F3E', fontWeight: 600, whiteSpace: 'nowrap' } : { color: '#374151' }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function KvTable({ rows }: { rows: { key: string; value: string }[] }) {
  return (
    <div className="rounded-xl overflow-hidden border border-[#E2E8F0] shadow-sm">
      <table className="w-full text-xs">
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFF]'}>
              <td
                className="px-3 py-2.5 border-b border-[#EFF2F7] font-semibold text-[#232F3E] w-[40%]"
                style={{ verticalAlign: 'top' }}
              >
                {row.key}
              </td>
              <td className="px-3 py-2.5 border-b border-[#EFF2F7] text-[#374151]">
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function QuickRefPage({ data }: QuickRefPageProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-8">
      {/* シナリオ → サービス対応表 */}
      <section>
        <SectionHeader title="シナリオ別サービス選択" />
        <KvTable rows={data.scenarios.map((r) => ({ key: r.scenario, value: r.service }))} />
      </section>

      {/* 高頻出比較問題 */}
      <section>
        <SectionHeader title="よく出る比較問題" />
        <KvTable rows={data.comparisons.map((r) => ({ key: r.question, value: r.answer }))} />
      </section>

      {/* DR 戦略 */}
      <section>
        <SectionHeader title="DR 戦略（RTO / コスト比較）" />
        <QrTable
          headers={['戦略', 'RTO', 'コスト', '概要']}
          rows={data.drStrategies.map((r) => [r.strategy, r.rto, r.cost, r.description])}
        />
      </section>

      {/* S3 ストレージクラス */}
      <section>
        <SectionHeader title="S3 ストレージクラス比較" />
        <QrTable
          headers={['クラス', 'アクセス頻度', '最低保存期間', '取り出し時間']}
          rows={data.s3Classes.map((r) => [r.className, r.access, r.minStorage, r.retrieval])}
        />
      </section>

      {/* Route 53 ルーティング */}
      <section>
        <SectionHeader title="Route 53 ルーティングポリシー" />
        <KvTable rows={data.route53Policies.map((r) => ({ key: r.policy, value: r.description }))} />
      </section>
    </div>
  );
}
