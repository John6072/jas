# AURA website (aurawear)

A static website with a hidden dashboard. No server, no database, no build step.

Files:
- `index.html`: the website and the dashboard.
- `shop-data.json`: your products, discount codes and delivery fees. This is what customers see.
- `.nojekyll`: tells GitHub to serve the files as they are.

## Put it online with GitHub Pages (free)

1. Create a free GitHub account and turn on two-step login (2FA). Anyone who gets into your GitHub account can change your site.
2. Create a **new public repository** (for example `aura-site`).
3. Upload `index.html`, `shop-data.json` and `.nojekyll` (Add file > Upload files > Commit).
4. Go to **Settings > Pages**, choose **Deploy from a branch**, branch **main**, folder **/(root)**, then Save.
5. After a minute your site is live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## Connect your own domain

1. In **Settings > Pages > Custom domain**, type your domain and Save. Tick **Enforce HTTPS** when it appears.
2. At your domain registrar, add the DNS records listed in GitHub's guide "Managing a custom domain for your GitHub Pages site" (A records for the main domain and a CNAME for `www`). Copy the values from that guide because they can change.
3. DNS changes can take from a few minutes to a day.

## The hidden dashboard

1. Open your website and **tap AURA at the top 5 times**.
2. Log in with your username and password.
3. Use the bottom tabs: Overview, Products, Orders, Codes, Settings.

Your changes are saved **only in your own browser** until you publish them. Customers cannot see or change anything in your dashboard. Use **Preview shop** (top of the dashboard) to see your changes as a customer would.

### Publishing your changes to customers
1. In the dashboard open **Settings** and tap **Copy shop data**.
2. On GitHub, open `shop-data.json`, tap the pencil (edit), select all, paste, then **Commit changes**.
3. Wait about a minute and refresh your website.

If you added photos and Copy fails, tap **Download shop-data.json** and upload the file to the repository instead.

### Good to know
- **Orders** are saved only in the browser you used (they are never published). Export them regularly from the Overview tab. Clearing your browser data erases them.
- **Stock** goes down when you log a sale in the dashboard, and customers see the new stock after you publish.
- Use the same browser each time, or your work will be split across devices.
- If you tap "Discard my changes", the dashboard goes back to what is published.
- **Changing your password** needs a new hash in `index.html`. Ask Claude to do it.

## Settings in index.html
Near the top of the script you can change `WHATSAPP` (your number, country code first, no +), `PAY_URL` (your online payment link) and the default delivery fees.

## Notes
- Orders arrive on WhatsApp. Always check the total in the message before accepting an order.
- Prices and discount codes are calculated in the customer's browser, so verify totals on each order.
