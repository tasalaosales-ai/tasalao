import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { createPublicClient } from "./supabase-public.server";

export const getProducts = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("products")
    .select("id, name, description, presentation, price, stock, image_url, sort_order")
    .eq("is_active", true)
    .order("sort_order")
    .order("created_at");
  if (error) {
    console.error("getProducts", error);
    throw new Error("No pudimos cargar los productos");
  }
  return data;
});

export const getSettings = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select(
      "whatsapp_number, instagram_url, contact_email, phone, address, business_hours, wholesale_info, product_badge",
    )
    .maybeSingle();
  if (error) {
    console.error("getSettings", error);
    throw new Error("No pudimos cargar los datos del sitio");
  }
  return (
    data ? { ...data, instagram_url: (data.instagram_url || "https://www.instagram.com/tasalao.sales/").replace("instagram.com/tasalaosales", "instagram.com/tasalao.sales") } : {
      whatsapp_number: "",
      instagram_url: "https://www.instagram.com/tasalao.sales/",
      contact_email: "",
      phone: "",
      address: "",
      business_hours: "",
      wholesale_info: "",
      product_badge: "",
    }
  );
});

/** Only the texts the owner changed in the panel; the originals live in site-texts.ts. */
export const getTexts = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = createPublicClient();
  const { data, error } = await supabase.from("site_texts").select("key, value");
  if (error) {
    console.error("getTexts", error);
    throw new Error("No pudimos cargar los textos del sitio");
  }
  const saved: Record<string, string> = {};
  for (const row of data ?? []) saved[row.key] = row.value;
  return saved;
});

const orderInput = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().max(40),
  notes: z.string().trim().max(500),
  items: z
    .array(
      z.object({
        productId: z.uuid(),
        quantity: z.number().int().min(1).max(99),
      }),
    )
    .min(1)
    .max(30),
});

const orderResult = z.object({
  order_number: z.number(),
  total: z.number(),
  items: z.array(z.object({ name: z.string(), quantity: z.number(), unit_price: z.number() })),
});

type CreateOrderResult =
  | { ok: true; order: z.infer<typeof orderResult> }
  | { ok: false; error: string };

/** Saves the order. Prices and the total come from the database, never from the browser. */
export const createOrder = createServerFn({ method: "POST" })
  .inputValidator((d) => orderInput.parse(d))
  .handler(async ({ data }): Promise<CreateOrderResult> => {
    const supabase = createPublicClient();
    const { data: result, error } = await supabase.rpc("create_order", {
      p_name: data.name,
      p_phone: data.phone,
      p_notes: data.notes,
      p_items: data.items.map((i) => ({ product_id: i.productId, quantity: i.quantity })),
    });
    if (error) {
      console.error("createOrder", error);
      if (error.message.includes("ORDER_STOCK")) {
        const name = error.message.split("ORDER_STOCK:")[1]?.trim();
        return { ok: false, error: `No hay stock suficiente de ${name ?? "un producto"}.` };
      }
      if (error.message.includes("ORDER_UNAVAILABLE")) {
        return { ok: false, error: "Un producto de tu carrito ya no está disponible." };
      }
      return { ok: false, error: "No pudimos registrar tu pedido. Probá de nuevo." };
    }
    return { ok: true, order: orderResult.parse(result) };
  });

const contactInput = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.union([z.email().max(255), z.literal("")]),
  phone: z.string().trim().max(40),
  message: z.string().trim().min(1).max(2000),
});

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactInput.parse(d))
  .handler(async ({ data }) => {
    const supabase = createPublicClient();
    const { error } = await supabase.from("contact_submissions").insert(data);
    if (error) {
      console.error("submitContact", error);
      return { ok: false as const };
    }
    return { ok: true as const };
  });

const wholesaleInput = z.object({
  business_name: z.string().trim().min(2).max(150),
  contact_name: z.string().trim().min(2).max(100),
  business_type: z.string().trim().max(100),
  city: z.string().trim().max(100),
  phone: z.string().trim().min(5).max(40),
  email: z.union([z.email().max(255), z.literal("")]),
  message: z.string().trim().max(2000),
  wants_price_list: z.boolean(),
});

export const submitWholesale = createServerFn({ method: "POST" })
  .inputValidator((d) => wholesaleInput.parse(d))
  .handler(async ({ data }) => {
    const supabase = createPublicClient();
    const { error } = await supabase.from("wholesale_inquiries").insert(data);
    if (error) {
      console.error("submitWholesale", error);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
