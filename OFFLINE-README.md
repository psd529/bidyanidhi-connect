# বিদ্যানিধি ERP — সম্পূর্ণ অফলাইন সংস্করণ (v3.1)

## এই সংস্করণে কী পরিবর্তন হয়েছে
1. **সম্পূর্ণ অফলাইন**: Tailwind, FontAwesome, Chart.js, html2pdf, SheetJS, Hind Siliguri ফন্ট — সব `assets/vendor/` ও `assets/fonts/` এ লোকাল করা। কোনো ইন্টারনেট লাগে না।
2. **My Profile / Change Password**: উপরের বারে "প্রোফাইল" বাটন। যেকোনো লগইনড ইউজার নিজের পাসওয়ার্ড পরিবর্তন করতে পারে।
3. **হিসাব ইঞ্জিন যাচাই**: `recalculateCompleteAccountingEngine()` — Opening Balance, মূলধন, ঋণ Principal/Profit স্প্লিট, সঞ্চয় (deposit/withdraw/dps/fdr/profit), Voucher Income/Expense, NGO Loan/Interest — সব সঠিকভাবে Cash-in-Hand ও Working Capital হিসাব করছে।
4. **Print/Report টেমপ্লেট**: এখন Google Fonts এর বদলে লোকাল Hind Siliguri ব্যবহার করে।
5. **Service Worker v3.1**: সব লোকাল অ্যাসেট প্রি-ক্যাশ, তাই একবার লোড হলে চিরকাল অফলাইনে চলবে।

## সম্পূর্ণ ফ্রি হোস্টিং (আজীবন)
"লাইফটাইম ফ্রি টপ-লেভেল ডোমেইন" এখন আর নির্ভরযোগ্য নেই (Freenom বন্ধ)। কিন্তু নিচের সাব-ডোমেইন হোস্টিং **আজীবন ফ্রি** এবং HTTPS সহ:

| প্ল্যাটফর্ম | URL ফরম্যাট | পদ্ধতি |
|---|---|---|
| **GitHub Pages** | `yourname.github.io/bidyanidhi` | Repo তে ফাইলগুলো push → Settings → Pages → main branch |
| **Netlify Drop** | `bidyanidhi.netlify.app` | https://app.netlify.com/drop এ zip ড্র্যাগ |
| **Cloudflare Pages** | `bidyanidhi.pages.dev` | https://pages.cloudflare.com এ zip আপলোড |
| **Vercel** | `bidyanidhi.vercel.app` | https://vercel.com এ import |

সবচেয়ে সহজ: **Netlify Drop** — শুধু জিপ টেনে ছেড়ে দিন, তাৎক্ষণিক URL পাবেন।

## লোকাল ব্যবহার
`index.html` সরাসরি ব্রাউজারে খুলুন, অথবা যেকোনো স্ট্যাটিক সার্ভার (যেমন `python3 -m http.server`) দিয়ে চালান।

## ডিফল্ট ইউজার
- `pankaj` / `pankaj` (admin)
- `rubel` / `rubel` (manager)
- `sumon` / `sumon` (manager)

লগইনের পর "প্রোফাইল" বাটনে ক্লিক করে অবশ্যই পাসওয়ার্ড পরিবর্তন করুন।
