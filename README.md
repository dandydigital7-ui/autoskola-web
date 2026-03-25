# Autoškola - d demo web

Jednostránkový web s dark tématem, kontaktním formulářem a serverless odesláním e-mailu přes Resend.

## Spuštění lokálně

1. Nainstalujte závislosti:

```bash
npm install
```

2. Vytvořte `.env` podle `.env.example` a doplňte:

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL` (ověřený odesílatel v Resend; pro test lze `onboarding@resend.dev`)

3. Spusťte:

```bash
npm run dev
```

## Nasazení na Vercel

1. Import projektu do Vercel.
2. Nastavte environment proměnné:
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
3. Deploy.

Formulář odesílá zprávy na `autoskola@autoskola-d.cz` přes endpoint `/api/send`.
