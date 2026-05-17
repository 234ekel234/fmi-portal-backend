import 'dotenv/config'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client.ts'

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  // Shifts
  const shifts = await Promise.all([
    prisma.shift.upsert({
      where: { name: 'Morning' },
      update: {},
      create: { name: 'Morning', startTime: '06:00', endTime: '14:00' },
    }),
    prisma.shift.upsert({
      where: { name: 'Day' },
      update: {},
      create: { name: 'Day', startTime: '08:00', endTime: '17:00' },
    }),
    prisma.shift.upsert({
      where: { name: 'Afternoon' },
      update: {},
      create: { name: 'Afternoon', startTime: '14:00', endTime: '22:00' },
    }),
    prisma.shift.upsert({
      where: { name: 'Night' },
      update: {},
      create: { name: 'Night', startTime: '22:00', endTime: '06:00' },
    }),
  ])
  console.log(`Seeded ${shifts.length} shifts`)

  // Employees
  const employees = await Promise.all([
    prisma.employee.upsert({
      where: { bmsCode: 'BMS-001' },
      update: {},
      create: {
        bmsCode: 'BMS-001',
        firstName: 'Simoun',
        lastName: 'Tusi',
        email: 'simoun.tusi@fmi.com',
        department: 'MIS',
        position: 'Programmer',
        branch: 'Main',
        employmentType: 'Regular',
        status: 'ACTIVE',
        shiftId: shifts[1].id,
      },
    }),
    prisma.employee.upsert({
      where: { bmsCode: 'BMS-002' },
      update: {},
      create: {
        bmsCode: 'BMS-002',
        firstName: 'Jane',
        lastName: 'Santos',
        email: 'jane.santos@fmi.com',
        department: 'HR',
        position: 'HR Officer',
        branch: 'Main',
        employmentType: 'Regular',
        status: 'ACTIVE',
        shiftId: shifts[1].id,
      },
    }),
    prisma.employee.upsert({
      where: { bmsCode: 'BMS-003' },
      update: {},
      create: {
        bmsCode: 'BMS-003',
        firstName: 'Mark',
        lastName: 'Reyes',
        department: 'Operations',
        position: 'Supervisor',
        branch: 'Branch A',
        employmentType: 'Regular',
        status: 'ACTIVE',
        shiftId: shifts[0].id,
      },
    }),
  ])
  console.log(`Seeded ${employees.length} employees`)

  // Assets
  const assets = await Promise.all([
    prisma.asset.upsert({
      where: { tag: 'AST-001' },
      update: {},
      create: {
        tag: 'AST-001',
        name: 'Dell Laptop',
        category: 'Computer',
        brand: 'Dell',
        model: 'Latitude 5540',
        serialNumber: 'DL-SN-00123',
        status: 'ASSIGNED',
        assignedToId: employees[0].id,
      },
    }),
    prisma.asset.upsert({
      where: { tag: 'AST-002' },
      update: {},
      create: {
        tag: 'AST-002',
        name: 'Office Chair',
        category: 'Furniture',
        brand: 'Herman Miller',
        status: 'ASSIGNED',
        assignedToId: employees[1].id,
      },
    }),
    prisma.asset.upsert({
      where: { tag: 'AST-003' },
      update: {},
      create: {
        tag: 'AST-003',
        name: 'HP Monitor',
        category: 'Peripheral',
        brand: 'HP',
        model: '24mh',
        status: 'AVAILABLE',
      },
    }),
  ])
  console.log(`Seeded ${assets.length} assets`)

  // Tickets
  const tickets = await Promise.all([
    prisma.ticket.upsert({
      where: { id: 'seed-ticket-001' },
      update: {},
      create: {
        id: 'seed-ticket-001',
        title: 'Cannot access shared drive',
        description: 'Getting permission denied when trying to open the shared drive on \\\\fileserver\\shared.',
        status: 'OPEN',
        priority: 'HIGH',
        submittedById: employees[1].id,
        assignedToId: employees[0].id,
      },
    }),
    prisma.ticket.upsert({
      where: { id: 'seed-ticket-002' },
      update: {},
      create: {
        id: 'seed-ticket-002',
        title: 'Request for software installation',
        description: 'Need Adobe Acrobat installed on my workstation for document signing.',
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        submittedById: employees[2].id,
        assignedToId: employees[0].id,
      },
    }),
  ])
  console.log(`Seeded ${tickets.length} tickets`)
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
