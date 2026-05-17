import type { Request, Response } from 'express'
import prisma from '../lib/prisma.ts'

export async function getAll(req: Request, res: Response) {
  const employees = await prisma.employee.findMany({
    include: { shift: true },
    orderBy: { lastName: 'asc' },
  })
  res.json(employees)
}

export async function getOne(req: Request, res: Response) {
  const employee = await prisma.employee.findUnique({
    where: { id: req.params.id },
    include: { shift: true },
  })
  if (!employee) { res.status(404).json({ error: 'Not found' }); return }
  res.json(employee)
}

export async function create(req: Request, res: Response) {
  const { bmsCode, firstName, lastName, email, department, position, branch, employmentType, status, shiftId } = req.body
  const employee = await prisma.employee.create({
    data: { bmsCode, firstName, lastName, email, department, position, branch, employmentType, status, shiftId },
  })
  await (req as any).log({ action: 'CREATE', targetId: employee.id, after: employee })
  res.status(201).json(employee)
}

export async function update(req: Request, res: Response) {
  const before = await prisma.employee.findUnique({ where: { id: req.params.id } })
  if (!before) { res.status(404).json({ error: 'Not found' }); return }
  const employee = await prisma.employee.update({ where: { id: req.params.id }, data: req.body })
  await (req as any).log({ action: 'UPDATE', targetId: employee.id, before, after: employee })
  res.json(employee)
}

export async function remove(req: Request, res: Response) {
  const before = await prisma.employee.findUnique({ where: { id: req.params.id } })
  if (!before) { res.status(404).json({ error: 'Not found' }); return }
  await prisma.employee.delete({ where: { id: req.params.id } })
  await (req as any).log({ action: 'DELETE', targetId: req.params.id, before })
  res.status(204).send()
}
