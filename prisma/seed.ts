import { PrismaClient, UserRole, CouponType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // ─── Admin user ───────────────────────────────────────────────────────────
  const hashedPassword = await bcrypt.hash("Admin@123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@smclothing.in" },
    update: {},
    create: {
      name: "SM Admin",
      email: "admin@smclothing.in",
      password: hashedPassword,
      role: UserRole.admin,
    },
  });
  console.log(`✅ Admin user: ${admin.email}`);

  // ─── Categories ──────────────────────────────────────────────────────────
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "men" },
      update: {},
      create: { name: "Men", slug: "men", featured: true, order: 1 },
    }),
    prisma.category.upsert({
      where: { slug: "women" },
      update: {},
      create: { name: "Women", slug: "women", featured: true, order: 2 },
    }),
    prisma.category.upsert({
      where: { slug: "kids" },
      update: {},
      create: { name: "Kids", slug: "kids", featured: true, order: 3 },
    }),
    prisma.category.upsert({
      where: { slug: "footwear" },
      update: {},
      create: { name: "Footwear", slug: "footwear", featured: true, order: 4 },
    }),
    prisma.category.upsert({
      where: { slug: "accessories" },
      update: {},
      create: {
        name: "Accessories",
        slug: "accessories",
        featured: true,
        order: 5,
      },
    }),
  ]);
  console.log(`✅ ${categories.length} categories`);

  const [men, women, kids, footwear, accessories] = categories;

  // ─── Subcategories ────────────────────────────────────────────────────────
  const subcategories = await Promise.all([
    prisma.subcategory.upsert({
      where: { slug: "men-tshirts" },
      update: {},
      create: { name: "T-Shirts", slug: "men-tshirts", categoryId: men.id },
    }),
    prisma.subcategory.upsert({
      where: { slug: "men-shirts" },
      update: {},
      create: { name: "Shirts", slug: "men-shirts", categoryId: men.id },
    }),
    prisma.subcategory.upsert({
      where: { slug: "men-jeans" },
      update: {},
      create: { name: "Jeans", slug: "men-jeans", categoryId: men.id },
    }),
    prisma.subcategory.upsert({
      where: { slug: "women-dresses" },
      update: {},
      create: {
        name: "Dresses",
        slug: "women-dresses",
        categoryId: women.id,
      },
    }),
    prisma.subcategory.upsert({
      where: { slug: "women-tops" },
      update: {},
      create: { name: "Tops", slug: "women-tops", categoryId: women.id },
    }),
    prisma.subcategory.upsert({
      where: { slug: "women-kurtas" },
      update: {},
      create: { name: "Kurtas", slug: "women-kurtas", categoryId: women.id },
    }),
    prisma.subcategory.upsert({
      where: { slug: "kids-boys" },
      update: {},
      create: { name: "Boys", slug: "kids-boys", categoryId: kids.id },
    }),
    prisma.subcategory.upsert({
      where: { slug: "kids-girls" },
      update: {},
      create: { name: "Girls", slug: "kids-girls", categoryId: kids.id },
    }),
    prisma.subcategory.upsert({
      where: { slug: "sneakers" },
      update: {},
      create: {
        name: "Sneakers",
        slug: "sneakers",
        categoryId: footwear.id,
      },
    }),
    prisma.subcategory.upsert({
      where: { slug: "sandals" },
      update: {},
      create: {
        name: "Sandals",
        slug: "sandals",
        categoryId: footwear.id,
      },
    }),
    prisma.subcategory.upsert({
      where: { slug: "bags" },
      update: {},
      create: { name: "Bags", slug: "bags", categoryId: accessories.id },
    }),
    prisma.subcategory.upsert({
      where: { slug: "watches" },
      update: {},
      create: {
        name: "Watches",
        slug: "watches",
        categoryId: accessories.id,
      },
    }),
  ]);
  console.log(`✅ ${subcategories.length} subcategories`);

  const [
    menTshirts,
    menShirts,
    ,
    womenDresses,
    womenTops,
    ,
    ,
    ,
    sneakers,
    ,
    bags,
  ] = subcategories;

  // ─── Brands ───────────────────────────────────────────────────────────────
  const brands = await Promise.all([
    prisma.brand.upsert({
      where: { slug: "sm-signature" },
      update: {},
      create: { name: "SM Signature", slug: "sm-signature", featured: true },
    }),
    prisma.brand.upsert({
      where: { slug: "urban-thread" },
      update: {},
      create: { name: "Urban Thread", slug: "urban-thread", featured: true },
    }),
    prisma.brand.upsert({
      where: { slug: "desi-chic" },
      update: {},
      create: { name: "Desi Chic", slug: "desi-chic", featured: true },
    }),
    prisma.brand.upsert({
      where: { slug: "step-up" },
      update: {},
      create: { name: "Step Up", slug: "step-up", featured: false },
    }),
  ]);
  console.log(`✅ ${brands.length} brands`);

  const [smSignature, urbanThread, desiChic, stepUp] = brands;

  // ─── Products ─────────────────────────────────────────────────────────────
  const productData = [
    {
      name: "Classic Crew-Neck T-Shirt",
      slug: "classic-crew-neck-tshirt",
      description:
        "A wardrobe essential — 100% combed cotton crew-neck tee with a relaxed fit. Ideal for everyday casual wear.",
      categoryId: men.id,
      subcategoryId: menTshirts.id,
      brandId: smSignature.id,
      price: "599",
      salePrice: "449",
      sku: "SMC-MT-001",
      tags: ["tshirt", "casual", "cotton", "men"],
      featured: true,
      trending: true,
      bestseller: true,
      newArrival: false,
    },
    {
      name: "Slim Fit Oxford Shirt",
      slug: "slim-fit-oxford-shirt",
      description:
        "Crafted from soft Oxford fabric. Perfect for smart-casual occasions — pair it with chinos or jeans.",
      categoryId: men.id,
      subcategoryId: menShirts.id,
      brandId: urbanThread.id,
      price: "1299",
      salePrice: "999",
      sku: "SMC-MS-001",
      tags: ["shirt", "oxford", "slim-fit", "men"],
      featured: true,
      trending: false,
      bestseller: false,
      newArrival: true,
    },
    {
      name: "Ethnic Embroidered Kurta",
      slug: "ethnic-embroidered-kurta-men",
      description:
        "Festive-ready embroidered kurta made from premium cotton blend. Comes with matching pyjama.",
      categoryId: men.id,
      subcategoryId: menShirts.id,
      brandId: desiChic.id,
      price: "1799",
      salePrice: null,
      sku: "SMC-MK-001",
      tags: ["kurta", "ethnic", "festive", "men"],
      featured: false,
      trending: true,
      bestseller: false,
      newArrival: true,
    },
    {
      name: "Floral Wrap Dress",
      slug: "floral-wrap-dress",
      description:
        "A breezy, floral-print wrap dress made from rayon. Flattering silhouette for all body types.",
      categoryId: women.id,
      subcategoryId: womenDresses.id,
      brandId: smSignature.id,
      price: "1499",
      salePrice: "1099",
      sku: "SMC-WD-001",
      tags: ["dress", "floral", "wrap", "women"],
      featured: true,
      trending: true,
      bestseller: false,
      newArrival: true,
    },
    {
      name: "Printed Crop Top",
      slug: "printed-crop-top",
      description:
        "Trendy graphic-print crop top in a soft jersey fabric. Pairs perfectly with high-waisted jeans or skirts.",
      categoryId: women.id,
      subcategoryId: womenTops.id,
      brandId: urbanThread.id,
      price: "699",
      salePrice: "499",
      sku: "SMC-WT-001",
      tags: ["top", "crop", "printed", "women"],
      featured: false,
      trending: true,
      bestseller: true,
      newArrival: false,
    },
    {
      name: "Anarkali Suit Set",
      slug: "anarkali-suit-set",
      description:
        "Graceful Anarkali-style kurti with palazzo pants in a block-print cotton blend. Perfect for festive occasions.",
      categoryId: women.id,
      subcategoryId: womenDresses.id,
      brandId: desiChic.id,
      price: "2499",
      salePrice: "1899",
      sku: "SMC-WA-001",
      tags: ["anarkali", "kurti", "ethnic", "women"],
      featured: true,
      trending: false,
      bestseller: true,
      newArrival: false,
    },
    {
      name: "Kids Dino Graphic Tee",
      slug: "kids-dino-graphic-tee",
      description:
        "Soft, skin-friendly cotton tee with a fun dinosaur print. Available in vibrant colours for boys.",
      categoryId: kids.id,
      subcategoryId: subcategories[6].id,
      brandId: smSignature.id,
      price: "399",
      salePrice: "299",
      sku: "SMC-KB-001",
      tags: ["kids", "boys", "tshirt", "printed"],
      featured: false,
      trending: false,
      bestseller: true,
      newArrival: false,
    },
    {
      name: "Girls Floral Frock",
      slug: "girls-floral-frock",
      description:
        "Adorable sleeveless frock in a light cotton fabric with an all-over floral print and smocking detail.",
      categoryId: kids.id,
      subcategoryId: subcategories[7].id,
      brandId: smSignature.id,
      price: "699",
      salePrice: "549",
      sku: "SMC-KG-001",
      tags: ["kids", "girls", "frock", "floral"],
      featured: false,
      trending: true,
      bestseller: false,
      newArrival: true,
    },
    {
      name: "Canvas Low-Top Sneakers",
      slug: "canvas-low-top-sneakers",
      description:
        "Classic canvas low-top sneakers with rubber sole — lightweight and breathable for all-day wear.",
      categoryId: footwear.id,
      subcategoryId: sneakers.id,
      brandId: stepUp.id,
      price: "1299",
      salePrice: "999",
      sku: "SMC-FW-001",
      tags: ["sneakers", "canvas", "casual", "footwear"],
      featured: true,
      trending: true,
      bestseller: true,
      newArrival: false,
    },
    {
      name: "Vegan Leather Tote Bag",
      slug: "vegan-leather-tote-bag",
      description:
        "A spacious, structured tote bag in premium vegan leather — the perfect everyday work bag.",
      categoryId: accessories.id,
      subcategoryId: bags.id,
      brandId: urbanThread.id,
      price: "1999",
      salePrice: "1499",
      sku: "SMC-AC-001",
      tags: ["bag", "tote", "vegan", "accessories"],
      featured: true,
      trending: false,
      bestseller: false,
      newArrival: true,
    },
  ];

  for (const data of productData) {
    await prisma.product.upsert({
      where: { slug: data.slug },
      update: {},
      create: {
        ...data,
        price: data.price,
        salePrice: data.salePrice ?? undefined,
      },
    });
  }
  console.log(`✅ ${productData.length} products`);

  // ─── Banners ──────────────────────────────────────────────────────────────
  await Promise.all([
    prisma.banner.upsert({
      where: { id: "banner-hero-1" },
      update: {},
      create: {
        id: "banner-hero-1",
        title: "New Season Arrivals",
        subtitle: "Discover the latest trends in fashion",
        image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200",
        link: "/new-arrivals",
        order: 1,
        active: true,
      },
    }),
    prisma.banner.upsert({
      where: { id: "banner-hero-2" },
      update: {},
      create: {
        id: "banner-hero-2",
        title: "Women's Festive Edit",
        subtitle: "Up to 40% off on ethnic wear",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200",
        link: "/women",
        order: 2,
        active: true,
      },
    }),
    prisma.banner.upsert({
      where: { id: "banner-hero-3" },
      update: {},
      create: {
        id: "banner-hero-3",
        title: "Sneaker Drop 2024",
        subtitle: "Fresh kicks — shop now",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200",
        link: "/footwear",
        order: 3,
        active: true,
      },
    }),
  ]);
  console.log("✅ 3 banners");

  // ─── Coupons ──────────────────────────────────────────────────────────────
  await Promise.all([
    prisma.coupon.upsert({
      where: { code: "WELCOME10" },
      update: {},
      create: {
        code: "WELCOME10",
        description: "10% off on your first order",
        type: CouponType.percentage,
        value: "10",
        minOrder: "500",
        maxDiscount: "200",
        usageLimit: 1,
        validFrom: new Date("2024-01-01"),
        validTo: new Date("2026-12-31"),
        active: true,
      },
    }),
    prisma.coupon.upsert({
      where: { code: "FLAT200" },
      update: {},
      create: {
        code: "FLAT200",
        description: "₹200 flat discount on orders above ₹1500",
        type: CouponType.fixed,
        value: "200",
        minOrder: "1500",
        validFrom: new Date("2024-01-01"),
        validTo: new Date("2026-12-31"),
        active: true,
      },
    }),
    prisma.coupon.upsert({
      where: { code: "SAVE20" },
      update: {},
      create: {
        code: "SAVE20",
        description: "20% off sitewide — limited time",
        type: CouponType.percentage,
        value: "20",
        minOrder: "999",
        maxDiscount: "500",
        usageLimit: 500,
        validFrom: new Date("2024-01-01"),
        validTo: new Date("2026-12-31"),
        active: true,
      },
    }),
  ]);
  console.log("✅ 3 coupons");

  // ─── Site settings ────────────────────────────────────────────────────────
  const settings = [
    { key: "site_name", value: "SM Clothing" },
    { key: "site_tagline", value: "Wear Your Story" },
    {
      key: "contact_email",
      value: "support@smclothing.in",
    },
    { key: "contact_phone", value: "+91 98765 43210" },
    { key: "free_shipping_threshold", value: "999" },
    { key: "gst_rate", value: "5" },
  ];

  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }
  console.log(`✅ ${settings.length} site settings`);

  console.log("\n🎉 Seed complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
