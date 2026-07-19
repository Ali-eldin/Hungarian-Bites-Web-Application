import { prisma } from "@/utils/connect";
import { NextRequest, NextResponse } from "next/server";

// FETCH ALL PRODUCTS
export const GET = async (req: NextRequest) => {
  const { searchParams } = new URL(req.url);
  const cat = searchParams.get("cat");


  try {
    const products = await prisma.product.findMany({
      where: {
        ...(cat ? { catSlug: cat } : { isFeatured: true }),
      },
    });
    return new NextResponse(JSON.stringify(products), { status: 200 });
  } catch (err) {
    console.log(err);
    return new NextResponse(
      JSON.stringify({ message: "Something went wrong!" }),
      { status: 500 }
    );
  }
};
export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();
    const product = await prisma.product.create({
      data: {
        title: body.title,
        desc: body.desc,
        img: body.img,
        price: body.price,
        catSlug: body.catSlug,
        options: body.options,
      },
    });
    return new NextResponse(JSON.stringify(product), { status: 201 });
  } catch (err: any) {
    console.log("PRISMA ERROR:", err.message);
    return new NextResponse(
      JSON.stringify({ message: err.message }),
      { status: 500 }
    );
  }
};