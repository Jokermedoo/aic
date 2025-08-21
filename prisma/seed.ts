import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding ...')

  // Clean up existing data
  await prisma.project.deleteMany()
  await prisma.template.deleteMany()
  await prisma.user.deleteMany()

  // Create a sample user
  const hashedPassword = await bcrypt.hash('password123', 10)
  const user = await prisma.user.create({
    data: {
      email: 'user@example.com',
      password: hashedPassword,
    },
  })

  console.log(`Created user with id: ${user.id}`)

  // Create sample projects for the user
  await prisma.project.createMany({
    data: [
      { name: 'E-commerce Store', description: 'A modern online store for fashion.', userId: user.id },
      { name: 'Portfolio Website', description: 'Personal portfolio for a designer.', userId: user.id },
      { name: 'SaaS Landing Page', description: 'Landing page for a new software product.', userId: user.id },
    ],
  })

  console.log('Seeded projects.')

  // Create sample templates
  await prisma.template.createMany({
    data: [
      { name: 'Minimalist Blog', description: 'A clean, simple blog template.', category: 'Blog' },
      { name: 'Corporate Site', description: 'Professional template for businesses.', category: 'Business' },
      { name: 'Creative Agency', description: 'A vibrant template for creative agencies.', category: 'Portfolio' },
    ],
  })

  console.log('Seeded templates.')

  console.log('Seeding finished.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
