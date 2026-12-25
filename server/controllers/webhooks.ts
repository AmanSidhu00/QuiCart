

import { Request, Response } from "express";
import Stripe from "stripe";
import { prisma } from "../config/prisma.js";
import { inngest } from "../inngest/index.js";

export const stripeWebhook = async (request: Request, response: Response) => {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);
  let event;
  try {
    event = stripe.webhooks.constructEvent(
      request.body,
      request.headers["stripe-signature"] as string,
      process.env.STRIPE_WEBHOOK_SECRET as string,
    );
  } catch (err: any) {
    return response.status(400).send(`Webhook Error: ${err.message}`);
  }

  const session = event.data.object as any;
  const orderId = session.metadata?.orderId;

  if (event.type === "checkout.session.completed" && session.payment_status === "paid" && orderId) {
    const { count } = await prisma.order.updateMany({
      where: { id: orderId, isPaid: false },
      data: { isPaid: true },
    });

    if (count) {
      const order = await prisma.order.findUnique({ where: { id: orderId } });
      for (const item of order!.items as any[]) {
        await prisma.product.update({
          where: { id: item.product },
          data: { stock: { decrement: item.quantity } },
        });
        await inngest.send({ name: "inventory/stock.updated", data: { productId: item.product } });
      }
      await inngest.send({ name: "order/placed", data: { orderId } });
    }
  }

  if (event.type === "checkout.session.expired" && orderId) {
    await prisma.order.deleteMany({ where: { id: orderId, isPaid: false } });
  }

  response.json({ received: true });
};
