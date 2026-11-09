import 'server-only'
import type { OnchainInvoice } from './chain'
import type { InvoiceRow, RunRow } from './repo'

/** The verdict to show: the chain is the source of truth. If an operator resolved a manual
 *  review (or overrode a check), the onchain status no longer matches the workflow verdict. */
function displayVerdict(status: number, verdict: string | null): string | null {
	if (!verdict) return null
	const cleared = status === 3 || status === 5 || status === 6 // Eligible, Funded, Repaid
	if (cleared && verdict !== 'ELIGIBLE') return 'OPERATOR_APPROVED'
	if (status === 4 && verdict !== 'REJECTED') return 'OPERATOR_REJECTED'
	return verdict
}

export function summarize(row: InvoiceRow, chain: OnchainInvoice, run?: RunRow) {
	return {
		invoiceId: row.invoice_id,
		invoiceNumber: row.invoice_number,
		issuerName: row.issuer_name,
		issuerWallet: chain.issuer,
		buyerName: row.buyer_name,
		currency: row.currency,
		amount: chain.amount.toString(),
		financingAmount: chain.financingAmount.toString(),
		dueDate: Number(chain.dueDate),
		invoiceDate: row.invoice_date,
		status: chain.status, // from the chain
		documentHash: chain.documentHash,
		submitTx: row.submit_tx,
		verdict: displayVerdict(Number(chain.status), run?.verdict ?? null),
		grade: run?.risk_grade ?? null,
		createdAt: row.created_at,
	}
}

function parseRisk(json: string | null) {
	if (!json) return null
	try {
		return JSON.parse(json) as { model: string; simulated: true; rating: string; score: number | null; factors: { key: string; label: string; points: number; detail: string }[]; note?: string; minGrade: string; downgraded: boolean }
	} catch {
		return null
	}
}

export const parseRun = (run?: RunRow) =>
	run
		? {
				verdict: run.verdict,
				failedChecks: JSON.parse(run.failed_checks) as string[],
				reviewReasons: JSON.parse(run.review_reasons) as string[],
				externalReference: run.external_reference,
				verificationRef: run.verification_ref,
				recordTx: run.record_tx,
				simulated: run.source_simulated === 1,
				recordedBy: 'application-verifier-wallet',
				createdAt: run.created_at,
				reportJson: run.report_json,
				risk: parseRisk(run.risk_json),
			}
		: null
