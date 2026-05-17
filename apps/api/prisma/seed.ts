import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("GlowCart123!", 12);
  const [customer, seller, provider, influencer, admin] = await Promise.all([
    prisma.user.upsert({
      where: { email: "customer@glowcart.test" },
      update: {},
      create: { name: "Ava Rose", email: "customer@glowcart.test", passwordHash, roles: ["CUSTOMER"], loyaltyPoints: 1240, wallet: { create: { ledger: [] } } }
    }),
    prisma.user.upsert({
      where: { email: "seller@glowcart.test" },
      update: {},
      create: { name: "Luxe Bloom Beauty", email: "seller@glowcart.test", passwordHash, roles: ["SELLER"], isVerified: true, wallet: { create: { ledger: [] } } }
    }),
    prisma.user.upsert({
      where: { email: "provider@glowcart.test" },
      update: {},
      create: { name: "Nora Atelier", email: "provider@glowcart.test", passwordHash, roles: ["PROVIDER"], isVerified: true, wallet: { create: { ledger: [] } } }
    }),
    prisma.user.upsert({
      where: { email: "creator@glowcart.test" },
      update: {},
      create: { name: "Maya Glow", email: "creator@glowcart.test", passwordHash, roles: ["INFLUENCER"], wallet: { create: { ledger: [] } } }
    }),
    prisma.user.upsert({
      where: { email: "admin@glowcart.test" },
      update: {},
      create: { name: "GlowCart Admin", email: "admin@glowcart.test", passwordHash, roles: ["ADMIN"], wallet: { create: { ledger: [] } } }
    })
  ]);

  const skincare = await prisma.category.upsert({
    where: { slug: "skincare" },
    update: {},
    create: { name: "Skincare", slug: "skincare" }
  });
  const makeup = await prisma.category.upsert({
    where: { slug: "makeup" },
    update: {},
    create: { name: "Makeup", slug: "makeup" }
  });
  const services = await prisma.category.upsert({
    where: { slug: "beauty-services" },
    update: {},
    create: { name: "Beauty Services", slug: "beauty-services" }
  });
  const brand = await prisma.brand.upsert({
    where: { slug: "aurora-veil" },
    update: {},
    create: { name: "Aurora Veil", slug: "aurora-veil", verified: true, logoUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=512&auto=format&fit=crop" }
  });

  const productData = [
    {
      name: "Glass Skin Peptide Serum",
      slug: "glass-skin-peptide-serum",
      description: "A luminous peptide serum for dewy barrier support, fine line care, and makeup-ready skin.",
      price: 42,
      compareAtPrice: 58,
      images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop"],
      tags: ["skincare", "dry", "glow", "peptide", "barrier"],
      categoryId: skincare.id,
      stock: 34,
      isFlashSale: true
    },
    {
      name: "Velvet Matte Lip Cloud",
      slug: "velvet-matte-lip-cloud",
      description: "A soft-focus lip color with hydrating wear, transfer resistance, and creator-approved shades.",
      price: 24,
      compareAtPrice: 29,
      images: ["https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1200&auto=format&fit=crop"],
      tags: ["makeup", "lip", "matte", "viral", "shade-match"],
      categoryId: makeup.id,
      stock: 18,
      isFlashSale: false
    },
    {
      name: "Golden Hour Glow Palette",
      slug: "golden-hour-glow-palette",
      description: "A travel-ready face palette with blush, bronzer, and champagne glow made for quick routines.",
      price: 52,
      compareAtPrice: 64,
      images: ["https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop"],
      tags: ["makeup", "bundle", "glow", "complete-the-look"],
      categoryId: makeup.id,
      stock: 7,
      isFlashSale: true
    }
  ];

  const products = [];
  for (const item of productData) {
    products.push(await prisma.product.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        ...item,
        sellerId: seller.id,
        brandId: brand.id,
        currency: "USD",
        ingredients: ["niacinamide", "squalane", "hyaluronic acid"],
        moderationStatus: "APPROVED",
        rating: 4.8,
        reviewCount: 128,
        variants: {
          create: [
            { name: "Standard", sku: `${item.slug}-std`, stock: item.stock, attrs: { size: "full" } },
            { name: "Mini", sku: `${item.slug}-mini`, stock: 12, price: Math.round(item.price * 0.6), attrs: { size: "mini" } }
          ]
        }
      }
    }));
  }

  await prisma.service.upsert({
    where: { slug: "bridal-soft-glam-package" },
    update: {},
    create: {
      title: "Bridal Soft Glam Package",
      slug: "bridal-soft-glam-package",
      description: "Luxury bridal makeup with trial session, skin prep, lashes, and wedding-day touch-up kit.",
      providerId: provider.id,
      categoryId: services.id,
      price: 380,
      durationMinutes: 180,
      locationMode: "HYBRID",
      serviceAreaKm: 45,
      portfolio: ["https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1200&auto=format&fit=crop"],
      availability: { weekly: ["Fri", "Sat", "Sun"], hours: ["09:00", "18:00"] },
      rating: 4.9,
      reviewCount: 74
    }
  });

  const profile = await prisma.affiliateProfile.upsert({
    where: { handle: "mayaglow" },
    update: {},
    create: {
      userId: influencer.id,
      handle: "mayaglow",
      bio: "Creator storefront for dewy skin, soft glam, and viral beauty finds.",
      commissionRate: 10,
      storefrontTheme: { accent: "rose", layout: "video-first" }
    }
  });

  for (const product of products) {
    await prisma.affiliateLink.upsert({
      where: { code: `MAYA-${product.slug.slice(0, 8).toUpperCase()}` },
      update: {},
      create: {
        profileId: profile.id,
        productId: product.id,
        code: `MAYA-${product.slug.slice(0, 8).toUpperCase()}`,
        clicks: 840,
        conversions: 76
      }
    });
  }

  await prisma.coupon.upsert({
    where: { code: "GLOW15" },
    update: {},
    create: {
      code: "GLOW15",
      description: "Launch offer for first-time GlowCart shoppers.",
      type: "PERCENT",
      value: 15,
      startsAt: new Date(),
      endsAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 90),
      usageLimit: 5000
    }
  });

  await prisma.livestreamSession.create({
    data: {
      hostId: influencer.id,
      title: "Sunday Glow Drop: peptide skin prep and lip clouds",
      startsAt: new Date(Date.now() + 1000 * 60 * 60 * 6),
      comments: [],
      products: { create: products.map((product) => ({ productId: product.id })) }
    }
  });

  await prisma.order.create({
    data: {
      customerId: customer.id,
      subtotal: 118,
      shippingTotal: 0,
      taxTotal: 9.74,
      grandTotal: 127.74,
      status: "PROCESSING",
      shippingAddress: { city: "Dubai", country: "AE", line1: "Palm Glow Street" },
      payment: { create: { provider: "stripe", method: "apple_pay", status: "PAID", amount: 127.74 } },
      items: { create: products.slice(0, 2).map((product) => ({ productId: product.id, quantity: 1, unitPrice: product.price })) }
    }
  });

  console.log("Seeded GlowCart demo data", { admin: admin.email, customer: customer.email });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
