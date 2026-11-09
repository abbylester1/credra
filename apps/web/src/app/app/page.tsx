'use client'

import Link from 'next/link'
import { SignInGate } from '@/components/SignInGate'
import { Activity, GettingStarted, Pipeline, Protocol } from '@/components/OverviewExtras'
import { Amount, Button, fmtDate, InlineNotice, MetricCard, MetricsSkeleton, PageHeader } from '@/components/ui'
import { useInvoices, type InvoiceSummary, type Scope } from '@/lib/useInvoices'
import { useRole } from '@/lib/useRole'

const Metric = MetricCard

/** Financing-weighted return over the term, its annualised equivalent, and average days to due, across open invoices. */
function yieldStats(items: InvoiceSummary[]) {
	const now = Date.now() / 1000
	let w = 0, simple = 0, apr = 0, days = 0
	for (const i of items) {
		const fin = Number(i.financingAmount), amt = Number(i.amount)
		const d = (i.dueDate - now) / 86400
		if (fin <= 0 || d < 1) continue // overdue or same-day invoices would distort the figures
		const r = (amt - fin) / fin
		w += fin; simple += fin * r; apr += fin * r * (365 / d); days += fin * d
	}
	if (!w) return { ret: '—', apr: '', tenor: '—' }
	return { ret: `${((simple / w) * 100).toFixed(1)}%`, apr: `≈ ${((apr / w) * 100).toFixed(0)}% a year`, tenor: `${Math.round(days / w)}d` }
}
const Count = ({ n }: { n: number }) => <span className="num text-[32px] font-medium leading-none">{n}</span>

function Overview({ scope, role, headers }: { scope: Scope; role: string; headers?: Record<string, string> }) {
	const q = useInvoices(scope, headers)
	if (q.isLoading) return <MetricsSkeleton />
	if (q.error) return <InlineNotice tone="error">We could not load your activity. Nothing was changed.</InlineNotice>
	const items: InvoiceSummary[] = q.data ?? []
	const sum = (f: (i: InvoiceSummary) => boolean, pick: (i: InvoiceSummary) => string) => items.filter(f).reduce((s, i) => s + BigInt(pick(i)), 0n)

	const metrics =
		role === 'business'
			? [
					['Total invoices', <Count key="a" n={items.length} />],
					['Awaiting verification', <Count key="b" n={items.filter((i) => i.status === 1 || i.status === 2).length} />],
					['Financing received', <Amount key="c" value={sum((i) => i.status === 5 || i.status === 6, (i) => i.financingAmount)} figure />],
					['Outstanding to repay', <Amount key="d" value={sum((i) => i.status === 5, (i) => i.amount)} figure />],
				]
			: role === 'investor'
				? [
						['Open for funding', <Count key="a" n={items.length} />],
						['Available financing', <Amount key="b" value={sum(() => true, (i) => i.financingAmount)} figure />],
						['Avg. return to due date', <span key="c" className="flex items-baseline gap-2"><span className="num text-[32px] font-medium leading-none text-verified">{yieldStats(items).ret}</span><span className="text-[12px] text-ink-3">{yieldStats(items).apr}</span></span>],
						['Avg. tenor', <span key="d" className="num text-[32px] font-medium leading-none">{yieldStats(items).tenor}</span>],
					]
				: [
						['In review', <Count key="a" n={items.filter((i) => i.status === 2).length} />],
						['Eligible', <Count key="b" n={items.filter((i) => i.status === 3).length} />],
						['Rejected', <Count key="c" n={items.filter((i) => i.status === 4).length} />],
						['Total invoices', <Count key="d" n={items.length} />],
					]

	return (
		<>
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{metrics.map(([l, v], i) => <Metric key={l as string} label={l as string} i={i}>{v}</Metric>)}
			</div>
			{role === 'investor' && (
				<p className="mt-3 text-[13px] text-ink-3">Returns assume the payer repays in full on the due date. Repayment is not guaranteed and defaults are not enforced onchain in this testnet MVP; the receivable token is your claim.</p>
			)}
			<div className="mt-6 grid gap-4 rounded-[20px] border border-hair bg-inset p-4 md:p-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
				<Activity items={items} label={role === 'investor' ? 'Available invoices' : undefined} />
				<Pipeline items={items} />
			</div>
		</>
	)
}

export default function OverviewPage() {
	const { role, loading } = useRole()
	return (
		<>
			<PageHeader
				title="Overview"
				description={
					role === 'investor' ? 'Verified invoices open for funding. Browse, review and commit.' :
					role === 'operator' ? 'Platform activity across all invoices and investors.' :
					'Your financing activity, the pipeline and where to go next.'
				}
			/>
			{loading ? (
				<MetricsSkeleton />
			) : role === 'operator' ? (
				<Overview scope="all" role="operator" />
			) : role === 'investor' ? (
				<Overview scope="marketplace" role="investor" />
			) : (
				<SignInGate skeleton={<MetricsSkeleton />}>{(h) => <Overview scope="mine" role="business" headers={h} />}</SignInGate>
			)}
			<div className="mt-6 grid gap-6 lg:grid-cols-2">
				<GettingStarted role={role} />
				<Protocol />
			</div>
		</>
	)
}
