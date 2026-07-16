const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
const TO_EMAILS = [
  'nathslade01@gmail.com',
  'second@example.com', // ← replace with the second recipient
];
const FROM_EMAIL = 'onboarding@resend.dev';

Deno.serve(async (req) => {
  try {
    const payload = await req.json();
    const lead = payload.record;

    if (!lead) {
      return new Response(JSON.stringify({ error: 'No record in payload' }), { status: 400 });
    }

    const submittedAt = new Date(lead.created_at).toLocaleString('en-US', {
      timeZone: 'America/Chicago',
      dateStyle: 'full',
      timeStyle: 'short',
    });

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Quote Request — DRL Logistics</title>
</head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:Inter,system-ui,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(12,22,53,0.10);">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#05122A,#0C1635);padding:32px 40px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <span style="font-size:22px;font-weight:900;color:#ffffff;letter-spacing:-0.5px;">DRL</span>
                    <span style="display:block;font-size:10px;font-weight:600;color:rgba(255,255,255,0.5);letter-spacing:2px;text-transform:uppercase;margin-top:2px;">Management &amp; Logistics</span>
                  </td>
                  <td align="right">
                    <span style="background:#2663FF;color:#ffffff;font-size:11px;font-weight:700;padding:6px 14px;border-radius:20px;letter-spacing:0.5px;text-transform:uppercase;">New Lead</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:36px 40px 28px;">
              <h1 style="margin:0 0 6px;font-size:22px;font-weight:800;color:#0C1635;">New Quote Request</h1>
              <p style="margin:0 0 28px;font-size:14px;color:#64748b;">${submittedAt}</p>

              <!-- Contact info -->
              <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;margin-bottom:20px;">
                <tr style="background:#f8fafc;">
                  <td style="padding:12px 16px;font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;" colspan="2">Contact Details</td>
                </tr>
                <tr style="border-top:1px solid #e2e8f0;">
                  <td style="padding:13px 16px;font-size:12px;font-weight:600;color:#64748b;width:130px;">Full Name</td>
                  <td style="padding:13px 16px;font-size:14px;font-weight:700;color:#0C1635;">${lead.name}</td>
                </tr>
                ${lead.company ? `
                <tr style="border-top:1px solid #e2e8f0;">
                  <td style="padding:13px 16px;font-size:12px;font-weight:600;color:#64748b;">Company</td>
                  <td style="padding:13px 16px;font-size:14px;color:#0C1635;">${lead.company}</td>
                </tr>` : ''}
                <tr style="border-top:1px solid #e2e8f0;">
                  <td style="padding:13px 16px;font-size:12px;font-weight:600;color:#64748b;">Email</td>
                  <td style="padding:13px 16px;font-size:14px;color:#2663FF;"><a href="mailto:${lead.email}" style="color:#2663FF;text-decoration:none;">${lead.email}</a></td>
                </tr>
                ${lead.phone ? `
                <tr style="border-top:1px solid #e2e8f0;">
                  <td style="padding:13px 16px;font-size:12px;font-weight:600;color:#64748b;">Phone</td>
                  <td style="padding:13px 16px;font-size:14px;color:#2663FF;"><a href="tel:${lead.phone}" style="color:#2663FF;text-decoration:none;">${lead.phone}</a></td>
                </tr>` : ''}
                ${lead.service_type ? `
                <tr style="border-top:1px solid #e2e8f0;">
                  <td style="padding:13px 16px;font-size:12px;font-weight:600;color:#64748b;">Service</td>
                  <td style="padding:13px 16px;font-size:14px;color:#0C1635;">${lead.service_type}</td>
                </tr>` : ''}
              </table>

              <!-- Message -->
              ${lead.message ? `
              <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;margin-bottom:20px;">
                <tr style="background:#f8fafc;">
                  <td style="padding:12px 16px;font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;">Message</td>
                </tr>
                <tr style="border-top:1px solid #e2e8f0;">
                  <td style="padding:16px;font-size:14px;color:#334155;line-height:1.7;">${lead.message.replace(/\n/g, '<br/>')}</td>
                </tr>
              </table>` : ''}

              <!-- CTA -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <a href="mailto:${lead.email}" style="display:inline-block;background:#0C1635;color:#ffffff;font-size:13px;font-weight:700;padding:13px 24px;border-radius:10px;text-decoration:none;margin-right:10px;">Reply to Lead</a>
                    ${lead.phone ? `<a href="tel:${lead.phone}" style="display:inline-block;background:#f1f5f9;color:#0C1635;font-size:13px;font-weight:700;padding:13px 24px;border-radius:10px;text-decoration:none;border:1px solid #e2e8f0;">Call Lead</a>` : ''}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 40px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;">
              <p style="margin:0;font-size:12px;color:#94a3b8;">DRL Management &amp; Logistics · (985) 498-8242 · info@dennisrichardsllc.org</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: `DRL Logistics <${FROM_EMAIL}>`,
        to: TO_EMAILS,
        subject: `New Quote Request — ${lead.name}${lead.company ? ` (${lead.company})` : ''}`,
        html,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error('Resend error:', data);
      return new Response(JSON.stringify({ error: data }), { status: res.status });
    }

    return new Response(JSON.stringify({ success: true, id: data.id }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Edge function error:', err);
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
});
