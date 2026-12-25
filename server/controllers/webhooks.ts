import { Request, Response } from "express";
import Stripe from "stripe";
import { prisma } from "../config/prisma.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

const handlePaymentIntentSucceeded = async (paymentIntent: Stripe.PaymentIntent) => {
  const sessions = await stripe.checkout.sessions.list({
    payment_intent: paymentIntent.id,
    limit: 1,
  });
  const orderId = sessions.data[0]?.metadata?.orderId;

  if (orderId) {
    await prisma.order.update({
      where: { id: orderId },
      data: { isPaid: true },
    });
  }
};

export const stripeWebhook = async (request: Request, response: Response) => {
  let event;

  // Verify webhook signature and extract the event
  // See https://stripe.com/docs/webhooks#verify-events for more information.
  const sig = request.headers["stripe-signature"];

  try {
    event = stripe.webhooks.constructEvent(request.body, 
        sig as string,
         endpointSecret);
  } catch (err) {
    response.status(400).send(`Webhook Error: ${err.message}`);
    return;
  }

  // Handle the event
  switch (event.type) {
    case "payment_intent.succeeded":
      await handlePaymentIntentSucceeded(event.data.object as Stripe.PaymentIntent);
        break;
    case "payment_method.attached":
      // TODO: define and call a function to handle the event payment_method.attached
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  // Return a response to acknowledge receipt of the event
  response.json({ received: true });
};
