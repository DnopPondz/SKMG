import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import { auth } from "@/lib/auth";
import { z } from "zod";

const productSchema = z.object({
  sku: z.string().min(1, "SKU is required"),
  name: z.string().min(1, "Name is required"),
  category: z.string().min(1, "Category is required"),
  minStock: z.coerce.number().min(0).default(5),
  price: z.coerce.number().min(0, "Price is required"),
  unit: z.string().default("ชิ้น"),
});

export async function POST(req: Request) {
  try {
    const session = await auth();
    // ตรวจสอบสิทธิ์ Admin ก่อนให้เพิ่มสินค้า
    if (session?.user?.role !== "admin") {
      return NextResponse.json({ message: "สิทธิ์ไม่เพียงพอ เฉพาะ Admin เท่านั้น" }, { status: 403 });
    }

    const rawData = await req.json();
    const parsed = productSchema.safeParse(rawData);

    if (!parsed.success) {
      return NextResponse.json({ message: "Invalid input data" }, { status: 400 });
    }

    const data = parsed.data;
    await connectDB();

    // สร้างสินค้าใหม่ในฐานข้อมูล
    const newProduct = await Product.create({
      sku: data.sku,
      name: data.name,
      category: data.category,
      minStock: data.minStock,
      price: data.price,
      unit: data.unit,
      quantity: 0, // เริ่มต้นสต็อกที่ 0 เสมอ
    });
    
    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}