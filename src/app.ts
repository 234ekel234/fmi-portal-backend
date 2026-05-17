import express from 'express'
import cors from 'cors'
import prisma from './lib/prisma.ts'
import employeeRoutes from './routes/employees.ts'
import shiftRoutes from './routes/shifts.ts'

const app = express()

app.use(cors())
app.use(express.json())

app.use((req: any, res, next) => {
  req.log = ({ action, module = 'EMPLOYEE', targetId, before, after }: any) =>
    prisma.auditLog.create({
      data: {
        actorId: req.user?.id ?? null,
        actorEmail: req.user?.email ?? null,
        action,
        module,
        targetId,
        before: before ?? undefined,
        after: after ?? undefined,
      },
    })
  next()
})

app.get('/', (req, res) => res.json({ status: 'ok', name: 'fmi-portal-api' }))

app.use('/api/employees', employeeRoutes)
app.use('/api/shifts', shiftRoutes)

app.use((err: Error, req: any, res: any, next: any) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

export default app
