import { Router } from "express";
import { prisma } from "../prisma";

export const propertiesRouter = Router();

propertiesRouter.get("/", async (req, res) => {
  try {
    const properties = await prisma.property.findMany({
      take: 20,
      orderBy: { createdAt: "desc" },
      include: {
        locality: {
          select: {
            id: true,
            name: true,
            city: true,
            state: true,
          },
        },
        media: {
          select: {
            url: true,
          },
          take: 1,
        },
        agents: {
          select: {
            subagent: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
            commissionPercentage: true,
            primaryAgent: true,
          },
        },
      },
    });

    const formatted = properties.map((property) => ({
      id: property.id,
      title: property.title,
      description: property.description,
      price: property.price,
      address: property.address,
      status: property.status,
      propertyType: property.propertyType,
      listingType: property.listingType,
      isVerified: property.isVerified,
      approvedAt: property.approvedAt,
      locality: property.locality,
      imageUrl: property.media[0]?.url ?? null,
      agents: property.agents,
    }));

    res.json(formatted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to load properties" });
  }
});

propertiesRouter.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const property = await prisma.property.findUnique({
      where: { id },
      include: {
        locality: true,
        media: true,
        agents: {
          include: {
            subagent: true,
          },
        },
      },
    });

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    res.json(property);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to load property" });
  }
});
