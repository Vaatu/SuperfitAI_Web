import Stripe from "stripe";
import { auth } from "@/lib/auth";

export async function POST(request: Request) {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");
    let { priceId } = await request.json();
    const userSession = await auth()
    console.log(userSession)
    const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        payment_method_types: ["card"],
        line_items: [
            {
                price: priceId,
                quantity: 1,
            },
        ],
        success_url: `${request.headers.get("origin")}/subscribe`,
        cancel_url: `${request.headers.get("origin")}/subscribe`,
        customer_email: userSession?.user?.email || undefined,
    });
    return Response.json({ url: session.url }, { status: 200 });
}