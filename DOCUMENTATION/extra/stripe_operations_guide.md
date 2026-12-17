# Stripe Operations Guide for Deft

## API Keys — Do You Need Them?

| Key | What It's For | Do You Need It Now? |
|---|---|---|
| **Publishable Key** (`pk_live_...`) | Used in frontend code for Stripe.js / Stripe Elements (custom checkout forms) | ❌ **No** — you're using Payment Links, not custom forms |
| **Secret Key** (`sk_live_...`) | Used in backend/server code to create charges, manage subscriptions, issue refunds programmatically | ❌ **No** — you do everything from the Stripe Dashboard manually |

**Bottom line:** With Payment Links, you don't need either key. You'd only need them if you later build:
- A custom checkout UI embedded in your site (needs Publishable Key)
- An API route to auto-create invoices, refunds, or modify subscriptions from code (needs Secret Key)

> [!CAUTION]
> **Never expose your Secret Key** in frontend code or commit it to Git. If you ever use it, store it in `.env.local` as a server-only variable (no `NEXT_PUBLIC_` prefix).

---

## Are You Done With Stripe? ✅

Yes, for your current setup you're **fully done**. Here's what works right now:

- ✅ Customer clicks a plan → Stripe checkout opens
- ✅ They pay upfront + start monthly subscription
- ✅ They get redirected back to your site with a success toast
- ✅ You get paid (once live mode is active)
- ✅ Stripe sends them receipts automatically
- ✅ You can manage everything from the Stripe Dashboard

---

## Managing Customers — Your Daily Workflow

### Where to find customers
**Stripe Dashboard → Customers** — every person who pays through your links automatically becomes a customer with their email, payment history, and active subscriptions.

### Where to find payments
**Stripe Dashboard → Payments** — see every transaction, whether it succeeded, failed, or was refunded.

### Where to find subscriptions  
**Stripe Dashboard → Subscriptions** — see all active monthly plans, who's paying, and when the next charge is.

---

## Edge Cases & How to Handle Them

### 1. Customer Wants to Upgrade (Starter → Growth)

**Scenario:** Customer paid ฿2,000 for Starter, now wants Growth (฿6,000).

**How to handle:**
1. Go to **Stripe Dashboard → Subscriptions**
2. Find their **Starter Monthly Support** subscription
3. Click it → **Update subscription** → swap "Starter Monthly Support" to "Growth Monthly Support"
4. Stripe will prorate automatically (credit remaining days of ฿200/month, charge ฿600/month going forward)
5. For the upfront difference (฿6,000 - ฿2,000 = ฿4,000), create a **one-time invoice**:
   - Go to **Customers** → find them → **Create invoice** → add ฿4,000 → send

### 2. Customer Wants to Downgrade (Premium → Growth)

**How to handle:**
1. Same process — update the subscription to the lower monthly price
2. The upfront fee is non-refundable (you already did the work), so no refund needed
3. If you want to offer credit, issue a **partial refund** from the original payment

### 3. Customer Wants to Cancel

**How to handle:**
1. Go to **Subscriptions** → find theirs → **Cancel subscription**
2. Choose: cancel immediately or at end of billing period
3. The upfront fee is typically non-refundable (work was already delivered)

### 4. Payment Fails (Card Declined)

**Stripe handles this automatically:**
- Retries 3 times over ~2 weeks
- Sends the customer email reminders
- If all retries fail, marks subscription as "past due"
- You'll see it in **Dashboard → Subscriptions** filtered by "Past due"

**Your action:** Reach out to the customer via LINE/email and ask them to update their payment method.

### 5. Customer Disputes / Chargebacks

**If a customer files a dispute with their bank:**
1. Stripe notifies you via email
2. Go to **Dashboard → Disputes**
3. Submit evidence (your contract, the delivered website, email communications)
4. Stripe holds the funds until the bank decides (usually 60-90 days)

> [!TIP]
> **Prevention:** Always have a clear scope of work in writing before starting. Send a confirmation email after delivery.

### 6. Customer Wants a Refund

1. Go to **Payments** → find the payment → **Refund**
2. Choose full or partial refund
3. Stripe processes it in 5-10 business days

---

## Useful Stripe Dashboard Settings

### Set Up Email Notifications
**Settings → Emails** → Enable:
- ✅ Successful payments
- ✅ Failed payments  
- ✅ Upcoming subscription renewals
- ✅ Disputes

### Set Up Customer Emails
**Settings → Customer emails** → Enable:
- ✅ Payment receipts (auto-sent after every charge)
- ✅ Failed payment notifications
- ✅ Invoice reminders

### Set Up Branding
**Settings → Branding** → Customize:
- Upload your Deft logo
- Set brand color to match your teal (#0F766E)
- This appears on all checkout pages and emails

---

## Going Live Checklist

When you're ready to accept real money:

- [ ] Switch Stripe to **Live Mode** (toggle in top-right of dashboard)
- [ ] Create **new Payment Links** in live mode (test links don't transfer)
- [ ] Update the 3 URLs in `src/data/pricing.ts` with live links
- [ ] Deploy to Vercel
- [ ] Make a real test purchase with a small amount to verify
- [ ] Set up your **bank account** in Stripe for payouts (Settings → Payouts)

---

## What's Possible Later (Needs API Keys)

If your business grows and you want to automate things, here's what you'd build with the API keys:

| Feature | Complexity | What It Does |
|---|---|---|
| Webhook listener | Medium | Auto-notify you on Slack/LINE when someone pays |
| Auto-invoice on upgrade | Medium | Programmatically create upgrade invoices |
| Customer portal | Low | Let customers manage their own subscription |
| Coupon / promo codes | Low | Create discount codes from the dashboard |
| Usage-based billing | High | Charge based on actual usage metrics |

> [!NOTE]
> **You don't need any of these right now.** Payment Links + manual dashboard management is the right approach when you have < 50 customers. Automate later when volume demands it.
