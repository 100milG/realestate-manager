import { PrismaClient, PropertyStatus, PropertyType, ListingType, LeadStatus, VisitStatus } from "@prisma/client";
import { faker } from "@faker-js/faker";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

const password = "Password123!";

async function main() {
  await prisma.user.deleteMany();
  await prisma.propertyRecommendation.deleteMany();
  await prisma.customerPreference.deleteMany();
  await prisma.propertyAgent.deleteMany();
  await prisma.visitSchedule.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.savedProperty.deleteMany();
  await prisma.message.deleteMany();
  await prisma.chatParticipant.deleteMany();
  await prisma.chatSession.deleteMany();
  await prisma.propertyMedia.deleteMany();
  await prisma.propertyAmenity.deleteMany();
  await prisma.amenity.deleteMany();
  await prisma.property.deleteMany();
  await prisma.locality.deleteMany();
  await prisma.aIReport.deleteMany();

  const passwordHash = await bcrypt.hash(password, 10);

  const admin = await prisma.user.create({
    data: {
      email: "admin@realestate.com",
      emailVerified: true,
      passwordHash,
      name: "Platform Admin",
      role: "ADMIN",
    },
  });

  const subagent1 = await prisma.user.create({
    data: {
      email: "subagent1@realestate.com",
      emailVerified: true,
      passwordHash,
      name: "Subagent One",
      role: "SUBAGENT",
    },
  });

  const subagent2 = await prisma.user.create({
    data: {
      email: "subagent2@realestate.com",
      emailVerified: true,
      passwordHash,
      name: "Subagent Two",
      role: "SUBAGENT",
    },
  });

  const customer1 = await prisma.user.create({
    data: {
      email: "customer1@realestate.com",
      emailVerified: true,
      passwordHash,
      name: "Customer One",
      role: "CUSTOMER",
    },
  });

  const customer2 = await prisma.user.create({
    data: {
      email: "customer2@realestate.com",
      emailVerified: true,
      passwordHash,
      name: "Customer Two",
      role: "CUSTOMER",
    },
  });

  const amenities = await prisma.amenity.createMany({
    data: [
      { name: "Swimming Pool", description: "Outdoor or indoor swimming facility." },
      { name: "Gym", description: "Fitness center available on site." },
      { name: "Parking", description: "Reserved parking available." },
      { name: "Power Backup", description: "Backup generator or UPS support." },
      { name: "Security", description: "24/7 security with CCTV." },
    ],
  });

  const localities = await Promise.all(
    ["Central City", "Riverside", "Sunset Hills"].map((name) =>
      prisma.locality.create({
        data: {
          name,
          city: "Metropolis",
          state: "State",
          country: "Country",
          latitude: Number(faker.location.latitude()),
          longitude: Number(faker.location.longitude()),
          poi: { landmarks: [faker.location.streetAddress(), faker.location.city()] },
          intelligence: { walkScore: faker.number.int({ min: 60, max: 95 }) },
        },
      })
    )
  );

  const propertyFixtures = await Promise.all(
    localities.flatMap((locality, index) => {
      return Array.from({ length: 2 }, async (_, propertyIndex) => {
        const property = await prisma.property.create({
          data: {
            title: `Modern home in ${locality.name}`,
            description: faker.lorem.paragraph(),
            price: faker.number.float({ min: 50000, max: 900000, precision: 1000 }),
            address: faker.location.streetAddress(),
            latitude: Number(faker.location.latitude()),
            longitude: Number(faker.location.longitude()),
            locality: { connect: { id: locality.id } },
            status: PropertyStatus.ACTIVE,
            propertyType: index === 0 ? PropertyType.APARTMENT : index === 1 ? PropertyType.VILLA : PropertyType.PLOT,
            listingType: index === 2 ? ListingType.RENT : ListingType.SALE,
            isVerified: true,
            approvedBy: admin.id,
            approvedAt: new Date(),
          },
        });

        await prisma.propertyAgent.create({
          data: {
            property: { connect: { id: property.id } },
            subagent: { connect: { id: index % 2 === 0 ? subagent1.id : subagent2.id } },
            primaryAgent: true,
            commissionPercentage: 3.5,
          },
        });

        return property;
      });
    })
  );

  const [property1, property2, property3, property4, property5, property6] = propertyFixtures;

  await prisma.savedProperty.createMany({
    data: [
      { userId: customer1.id, propertyId: property1.id },
      { userId: customer2.id, propertyId: property2.id },
    ],
  });

  await prisma.lead.createMany({
    data: [
      {
        customerId: customer1.id,
        propertyId: property1.id,
        subagentId: subagent1.id,
        status: LeadStatus.NEW,
        isUnlocked: true,
      },
      {
        customerId: customer2.id,
        propertyId: property2.id,
        subagentId: subagent2.id,
        status: LeadStatus.CONTACTED,
        isUnlocked: true,
      },
    ],
  });

  await prisma.visitSchedule.createMany({
    data: [
      {
        propertyId: property1.id,
        customerId: customer1.id,
        subagentId: subagent1.id,
        scheduledAt: faker.date.soon().toISOString(),
        status: VisitStatus.REQUESTED,
      },
      {
        propertyId: property2.id,
        customerId: customer2.id,
        subagentId: subagent2.id,
        scheduledAt: faker.date.soon().toISOString(),
        status: VisitStatus.APPROVED,
      },
    ],
  });

  await prisma.customerPreference.create({
    data: {
      user: { connect: { id: customer1.id } },
      preferences: {
        budget: { min: 100000, max: 350000 },
        types: ["APARTMENT", "VILLA"],
        cities: ["Metropolis"],
      },
    },
  });

  await prisma.propertyRecommendation.createMany({
    data: [
      {
        userId: customer1.id,
        propertyId: property1.id,
        score: 0.91,
        explanation: "Matches budget, locality, and preferred amenities.",
        generatedAt: new Date().toISOString(),
      },
      {
        userId: customer2.id,
        propertyId: property2.id,
        score: 0.84,
        explanation: "Recommended based on similar recent favorites.",
        generatedAt: new Date().toISOString(),
      },
    ],
  });

  await prisma.chatSession.create({
    data: {
      subject: "Property inquiry conversation",
      metadata: { purpose: "lead follow-up" },
      participants: {
        create: [
          { user: { connect: { id: customer1.id } }, role: "CUSTOMER" },
          { user: { connect: { id: subagent1.id } }, role: "SUBAGENT" },
        ],
      },
      messages: {
        create: [
          { sender: { connect: { id: customer1.id } }, senderType: "USER", content: "I want to know more about the property." },
          { sender: { connect: { id: subagent1.id } }, senderType: "SUBAGENT", content: "Sure, I can schedule a visit for you." },
        ],
      },
    },
  });

  await prisma.aIReport.create({
    data: {
      user: { connect: { id: customer1.id } },
      type: "Property Report",
      title: "Locality intelligence summary",
      content: { highlights: ["Strong rental demand", "Near transit"] },
      status: "COMPLETED",
      fileUrl: "https://example.com/reports/property-report.pdf",
    },
  });

  console.log("Seed data created successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
