# GO Manager

Mobile-first group-order management for K-pop merch organisers in New Zealand. The static demo ships with seeded Stray Kids and ITZY orders, hash-based routes, joiner claim flows, a shop, private order lookup, rules, and an admin workspace.

## Run locally

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`. Demo data is stored in browser `localStorage`; reset the demo by clearing site storage.

Run the domain logic tests with:

```bash
npm test
```

## Routes

- `#orders` active group orders and artist filters
- `#go/<id>` claim flow with set, batch, and merch items
- `#shop` leftover stock
- `#my-orders` username/passcode lookup surface
- `#rules` public house rules
- `#admin` organiser queues and enhancement tools

## Supabase setup

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor.
2. Set the admin email in the database with `alter database postgres set app.admin_email = 'you@example.com';`.
3. Configure Auth with email/password for the organiser account.
4. Put the project URL and anon key in [`config.js`](config.js). Only the public anon key belongs in this file; never commit a service-role key.
5. Create a Storage bucket called `go-manager` for payment screenshots and item images. Add Storage policies matching the admin/public rules in the SQL editor.

The app remains usable in demo mode when the config is empty. When configured, the Supabase client subscribes to Postgres changes and the header realtime indicator becomes live. Production writes should be connected to the typed table helpers before enabling the admin tools for real users.

The current admin tools sync their shared state through `app_public_state` and `app_private_state`. After creating the base schema, run the matching table and policy definitions from [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor. Admin login uses the Supabase Auth email and password; local demo password login is used only when Supabase is not configured.

Claim selections and usernames are included in the public synced state so every device can show shared set availability and who has claimed each option. After claims change, an organiser should use **Save to live site** in Admin to publish the latest state.

For cross-device claim submission, also run the `claim_events` table and policy definitions in [`supabase/schema.sql`](supabase/schema.sql). This lets joiners submit claims directly to Supabase while keeping claim usernames and selections visible to the public allocation view.

My orders uses username/password accounts. Passwords are stored as salted hashes in the `user_accounts` table; run its table and policy definitions from [`supabase/schema.sql`](supabase/schema.sql) to enable cross-device login. Admin → Settings includes the customer password manager for resets and removals.

## GitHub Pages

The workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) deploys the repository root to Pages whenever `main` changes. In repository settings, set Pages to **GitHub Actions**. Since this is a static site, hash routes work without server rewrites.

## Included organiser tools

The admin surface includes payment confirmation/rejection, a shipping queue, Instagram and Discord reminder templates, export, packing-list and profit/cost entry points, with demo feedback states. The schema provides claims, payment proofs, credits, shipment requests, store orders, blocked users and a claim edit log so those tools can be wired to live data without changing the public routes.

From Admin → GOs → Manage, organisers can add multiple dropdowns (items) to one group order, attach a picture to each dropdown, and move dropdowns up or down to control their public order.

Dropdowns can also be deleted. Set dropdowns accept a set count and member options; joiners select the members they want and see the number of complete sets still available.

New group orders include a sets-on-hand field. Set-based dropdowns secure at 60% of the configured set count for every member and show a visible `Secured` label on the GO once that threshold is reached.

Admins can adjust an individual joiner's amount owed from the `Who owes me` table. Adjustments are saved and reflected in totals and exports.
Existing claims keep their saved amounts when dropdown prices change. Check and adjust any previously incorrect claims individually.

In Admin → Payments, use `Mark paid` on a payment proof to mark the matching joiner's claims as paid. Those claims then leave the outstanding `Who owes me` list while remaining in payment history.

The Payments tab also includes all unpaid `Who owes me` claims, so an organiser can mark someone paid directly even when no payment proof has been submitted.

Paid claims automatically appear in Admin → Shipping. Add or edit the carrier and tracking number there; saving tracking marks the claim as shipped. Shipped claims remain in the queue until you click `Mark delivered`, which updates the joiner's My orders status too.

Saved shipment tracking is shown in the joiner's My orders view and in the Your shipments section.

Set dropdowns show each set's member allocation, including the joiner's username for filled members and `Still available` for unfilled members. A set is secured once 60% of its member choices are filled.

Set stock is tracked per dropdown option: three available sets means three units of every option. An individual member claim consumes stock only from that member, while an OT8/full-set claim consumes one unit from every option. The remaining stock is shown on each dropdown.

Admins can edit existing dropdowns from the GO manager, including their name, type, price, stock/set count, member options, description, and picture.
