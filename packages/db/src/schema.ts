import {
  pgTable,
  uuid,
  varchar,
  text,
  decimal,
  integer,
  boolean,
  timestamp,
  pgEnum,
  index,
  uniqueIndex,
  jsonb,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ── ENUMS ──────────────────────────────────────────────────────────────────

export const genderEnum = pgEnum("gender", ["men", "women", "unisex", "kids"]);
export const productStatusEnum = pgEnum("product_status", [
  "draft",
  "active",
  "archived",
]);
export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "completed",
  "cancelled",
  "refunded",
]);
export const paymentStatusEnum = pgEnum("payment_status", [
  "pending",
  "paid",
  "failed",
  "refunded",
  "partially_refunded",
]);
export const userRoleEnum = pgEnum("user_role", [
  "customer",
  "admin",
  "superadmin",
]);
export const loyaltyTierEnum = pgEnum("loyalty_tier", [
  "member",
  "insider",
  "true",
]);

// ── CATEGORIES ─────────────────────────────────────────────────────────────

export const categories = pgTable(
  "categories",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull(),
    parentId: uuid("parent_id").references((): typeof categories._.columns.id => categories.id),
    description: text("description"),
    imageUrl: text("image_url"),
    seoTitle: varchar("seo_title", { length: 255 }),
    seoDesc: text("seo_desc"),
    position: integer("position").default(0),
    isActive: boolean("is_active").default(true),
    gender: genderEnum("gender"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => ({
    slugIdx: uniqueIndex("categories_slug_idx").on(t.slug),
    parentIdx: index("categories_parent_idx").on(t.parentId),
  })
);

// ── PRODUCTS ───────────────────────────────────────────────────────────────

export const products = pgTable(
  "products",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull(),
    description: text("description"),
    shortDesc: text("short_desc"),
    skuPrefix: varchar("sku_prefix", { length: 50 }),
    brand: varchar("brand", { length: 100 }).default("True Religion"),
    gender: genderEnum("gender"),
    productType: varchar("product_type", { length: 50 }),
    basePrice: decimal("base_price", { precision: 10, scale: 2 }).notNull(),
    comparePrice: decimal("compare_price", { precision: 10, scale: 2 }),
    costPrice: decimal("cost_price", { precision: 10, scale: 2 }),
    status: productStatusEnum("status").default("draft").notNull(),
    isFeatured: boolean("is_featured").default(false),
    isNew: boolean("is_new").default(false),
    seoTitle: varchar("seo_title", { length: 255 }),
    seoDesc: text("seo_desc"),
    tags: text("tags").array(),
    metadata: jsonb("metadata"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => ({
    slugIdx: uniqueIndex("products_slug_idx").on(t.slug),
    statusIdx: index("products_status_idx").on(t.status),
    genderIdx: index("products_gender_idx").on(t.gender),
    featuredIdx: index("products_featured_idx").on(t.isFeatured),
  })
);

// ── PRODUCT VARIANTS ───────────────────────────────────────────────────────

export const productVariants = pgTable(
  "product_variants",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    productId: uuid("product_id")
      .references(() => products.id, { onDelete: "cascade" })
      .notNull(),
    sku: varchar("sku", { length: 100 }).notNull(),
    size: varchar("size", { length: 50 }),
    color: varchar("color", { length: 50 }),
    colorHex: varchar("color_hex", { length: 7 }),
    price: decimal("price", { precision: 10, scale: 2 }).notNull(),
    comparePrice: decimal("compare_price", { precision: 10, scale: 2 }),
    stockQty: integer("stock_qty").default(0).notNull(),
    reservedQty: integer("reserved_qty").default(0).notNull(),
    weight: decimal("weight", { precision: 8, scale: 2 }),
    isActive: boolean("is_active").default(true),
    position: integer("position").default(0),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => ({
    skuIdx: uniqueIndex("variants_sku_idx").on(t.sku),
    productIdx: index("variants_product_idx").on(t.productId),
  })
);

// ── PRODUCT IMAGES ─────────────────────────────────────────────────────────

export const productImages = pgTable(
  "product_images",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    productId: uuid("product_id")
      .references(() => products.id, { onDelete: "cascade" })
      .notNull(),
    variantId: uuid("variant_id").references(() => productVariants.id, {
      onDelete: "set null",
    }),
    url: text("url").notNull(),
    altText: varchar("alt_text", { length: 255 }),
    isPrimary: boolean("is_primary").default(false),
    position: integer("position").default(0),
    width: integer("width"),
    height: integer("height"),
    blurhash: varchar("blurhash", { length: 50 }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    productIdx: index("images_product_idx").on(t.productId),
  })
);

// ── PRODUCT CATEGORIES (junction) ─────────────────────────────────────────

export const productCategories = pgTable("product_categories", {
  productId: uuid("product_id")
    .references(() => products.id, { onDelete: "cascade" })
    .notNull(),
  categoryId: uuid("category_id")
    .references(() => categories.id, { onDelete: "cascade" })
    .notNull(),
});

// ── USERS ──────────────────────────────────────────────────────────────────

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 255 }),
    email: varchar("email", { length: 255 }).notNull(),
    emailVerified: timestamp("email_verified"),
    image: text("image"),
    passwordHash: varchar("password_hash", { length: 255 }),
    role: userRoleEnum("role").default("customer").notNull(),
    phone: varchar("phone", { length: 20 }),
    isActive: boolean("is_active").default(true),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => ({
    emailIdx: uniqueIndex("users_email_idx").on(t.email),
  })
);

// ── ORDERS ─────────────────────────────────────────────────────────────────

export const orders = pgTable(
  "orders",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderNumber: varchar("order_number", { length: 20 }).notNull(),
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    email: varchar("email", { length: 255 }).notNull(),
    status: orderStatusEnum("status").default("pending").notNull(),
    paymentStatus: paymentStatusEnum("payment_status")
      .default("pending")
      .notNull(),
    // Pricing
    subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
    discountAmount: decimal("discount_amount", { precision: 10, scale: 2 }).default("0"),
    shippingAmount: decimal("shipping_amount", { precision: 10, scale: 2 }).default("0"),
    taxAmount: decimal("tax_amount", { precision: 10, scale: 2 }).default("0"),
    total: decimal("total", { precision: 10, scale: 2 }).notNull(),
    // Shipping
    shippingMethod: varchar("shipping_method", { length: 50 }),
    trackingNumber: varchar("tracking_number", { length: 100 }),
    trackingUrl: text("tracking_url"),
    shippedAt: timestamp("shipped_at"),
    deliveredAt: timestamp("delivered_at"),
    // Payment
    stripePaymentIntentId: varchar("stripe_payment_intent_id", {
      length: 255,
    }),
    // Addresses stored as JSON snapshots
    shippingAddress: jsonb("shipping_address"),
    billingAddress: jsonb("billing_address"),
    // Promo
    couponCode: varchar("coupon_code", { length: 50 }),
    // Notes
    customerNote: text("customer_note"),
    adminNote: text("admin_note"),
    // Source
    source: varchar("source", { length: 50 }).default("web"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => ({
    orderNumberIdx: uniqueIndex("orders_number_idx").on(t.orderNumber),
    userIdx: index("orders_user_idx").on(t.userId),
    statusIdx: index("orders_status_idx").on(t.status),
    createdAtIdx: index("orders_created_at_idx").on(t.createdAt),
  })
);

// ── ORDER ITEMS ────────────────────────────────────────────────────────────

export const orderItems = pgTable("order_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderId: uuid("order_id")
    .references(() => orders.id, { onDelete: "cascade" })
    .notNull(),
  variantId: uuid("variant_id").references(() => productVariants.id, {
    onDelete: "set null",
  }),
  // Snapshot at time of purchase
  productName: varchar("product_name", { length: 255 }).notNull(),
  variantSku: varchar("variant_sku", { length: 100 }),
  variantSize: varchar("variant_size", { length: 50 }),
  variantColor: varchar("variant_color", { length: 50 }),
  imageUrl: text("image_url"),
  quantity: integer("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
  totalPrice: decimal("total_price", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── LOYALTY ────────────────────────────────────────────────────────────────

export const loyaltyAccounts = pgTable("loyalty_accounts", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull()
    .unique(),
  tier: loyaltyTierEnum("tier").default("member").notNull(),
  totalPoints: integer("total_points").default(0).notNull(),
  availablePoints: integer("available_points").default(0).notNull(),
  lifetimeSpend: decimal("lifetime_spend", { precision: 12, scale: 2 }).default("0"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ── RELATIONS ──────────────────────────────────────────────────────────────

export const productsRelations = relations(products, ({ many }) => ({
  variants: many(productVariants),
  images: many(productImages),
  categories: many(productCategories),
}));

export const productVariantsRelations = relations(
  productVariants,
  ({ one, many }) => ({
    product: one(products, {
      fields: [productVariants.productId],
      references: [products.id],
    }),
    images: many(productImages),
  })
);

export const ordersRelations = relations(orders, ({ one, many }) => ({
  user: one(users, { fields: [orders.userId], references: [users.id] }),
  items: many(orderItems),
}));

export const usersRelations = relations(users, ({ many, one }) => ({
  orders: many(orders),
  loyaltyAccount: one(loyaltyAccounts, {
    fields: [users.id],
    references: [loyaltyAccounts.userId],
  }),
}));
