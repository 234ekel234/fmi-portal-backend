import type { Request, Response } from 'express'
import prisma from '../lib/prisma.ts'

export async function getAll(req: Request, res: Response) {
  const shifts = await prisma.shift.findMany({ orderBy: { name: 'asc' } })
  res.json(shifts)
}
