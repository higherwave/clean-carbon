import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow, Tag } from '@carbon/react'
import styles from './App.module.scss'

// A sample page to start from: replace it with the design. Sample content only (the made-up Anchor CX story), never real names or customers.
const STEPS = [
  { step: 'Design review', approver: 'Priya Natarajan', status: 'Approved' },
  { step: 'Accessibility', approver: 'Marcus Bell', status: 'Waiting' },
  { step: 'Legal', approver: 'Dana Okafor', status: 'Not started' },
] as const
const TAG = { Approved: 'green', Waiting: 'warm-gray', 'Not started': 'gray' } as const

export function App() {
  return (
    <main className={styles.page}>
      <header className={styles.head}>
        <p className={styles.eyebrow}>Anchor CX</p>
        <h1 className={styles.title}>Approval chain</h1>
        <p className={styles.lede}>Who signs off the health score launch, and where each step stands.</p>
      </header>
      <TableContainer>
        <Table size="md" aria-label="Approval steps">
          <TableHead>
            <TableRow>
              <TableHeader>Step</TableHeader>
              <TableHeader>Approver</TableHeader>
              <TableHeader>Status</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {STEPS.map((s) => (
              <TableRow key={s.step}>
                <TableCell>{s.step}</TableCell>
                <TableCell>{s.approver}</TableCell>
                <TableCell><Tag type={TAG[s.status]} size="sm">{s.status}</Tag></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <div className={styles.actions}>
        <Button kind="primary">Send for approval</Button>
        <Button kind="tertiary">Save as draft</Button>
      </div>
    </main>
  )
}
