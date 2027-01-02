// backend/emailTemplate.js
// Branded HTML email templates matching the Tours & Rides website.
// Table-based layout + inline CSS so it renders in Gmail, Outlook, Yahoo and Apple Mail.

const SITE_URL = process.env.FRONTEND_URL || "http://localhost:3000";

const escapeHtml = (value) =>
    String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

// Keeps every line break and special character the admin typed
const formatMessage = (value) => escapeHtml(value).replace(/\r?\n/g, "<br />");

const sectionCard = (label, contentHtml, accent = "#5ce1b6") => `
    <tr>
        <td style="padding:0 32px 18px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                   style="background-color:#f6f5f2;border-left:3px solid ${accent};border-radius:0 6px 6px 0;">
                <tr>
                    <td style="padding:18px 22px;">
                        <p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:1.8px;
                                  text-transform:uppercase;color:#c0451a;">${escapeHtml(label)}</p>
                        <div style="font-size:14px;line-height:1.75;color:#12261d;">${contentHtml}</div>
                    </td>
                </tr>
            </table>
        </td>
    </tr>`;

const ctaButton = (cta) => `
    <tr>
        <td style="padding:6px 32px 30px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                    <td style="background-color:#d84e1b;border-radius:5px;">
                        <a href="${escapeHtml(cta.url)}"
                           style="display:inline-block;padding:13px 26px;font-size:13px;font-weight:700;
                                  letter-spacing:0.6px;color:#ffffff;text-decoration:none;">
                            ${escapeHtml(cta.label)} &rarr;
                        </a>
                    </td>
                </tr>
            </table>
        </td>
    </tr>`;

/**
 * Core branded wrapper. `message` is the plain text written by the admin;
 * it is HTML-escaped and its line breaks are preserved.
 */
export const wrapEmail = ({
    preheader = "",
    eyebrow = "",
    title = "",
    greeting = "",
    message = "",
    extraHtml = "",
    plainExtra = "",
    reference = "",
    cta = null,
}) => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#faf8f1;font-family:Arial,Helvetica,sans-serif;color:#12261d;">
    <div style="display:none;font-size:1px;color:#faf8f1;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
        ${escapeHtml(preheader)}
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
           style="background-color:#faf8f1;padding:28px 12px;">
        <tr>
            <td align="center">
                <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"
                       style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid #e5e0d5;
                              border-radius:8px;overflow:hidden;">

                    <!-- Header: matches .site-header -->
                    <tr>
                        <td style="background-color:#083c30;padding:24px 32px;border-bottom:3px solid #5ce1b6;">
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td style="width:44px;height:44px;background-color:#124d3f;
                                              border:1px solid #5ce1b6;border-radius:50%;text-align:center;
                                              font-family:Georgia,'Times New Roman',serif;font-size:15px;
                                              font-weight:700;color:#5ce1b6;vertical-align:middle;">
                                        T&amp;R
                                    </td>
                                    <td style="padding-left:13px;vertical-align:middle;">
                                        <div style="font-family:Georgia,'Times New Roman',serif;font-size:21px;
                                                    font-weight:600;color:#ffffff;line-height:1.1;">Tours &amp; Rides</div>
                                        <div style="font-size:10px;font-weight:700;letter-spacing:2.4px;
                                                    color:#62deb5;text-transform:uppercase;margin-top:3px;">Expeditions</div>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Title band -->
                    <tr>
                        <td style="padding:32px 32px 10px;">
                            ${eyebrow ? `<p style="margin:0 0 9px;font-size:11px;font-weight:700;letter-spacing:2px;
                                            text-transform:uppercase;color:#c0451a;">${escapeHtml(eyebrow)}</p>` : ""}
                            <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:29px;
                                       line-height:1.25;font-weight:600;color:#083c30;">${escapeHtml(title)}</h1>
                            <div style="height:3px;width:52px;background-color:#d84e1b;margin:16px 0 0;"></div>
                        </td>
                    </tr>

                    <!-- Greeting + admin message -->
                    <tr>
                        <td style="padding:22px 32px 18px;">
                            ${greeting ? `<p style="margin:0 0 16px;font-size:15px;line-height:1.6;
                                             color:#3d4a44;">${escapeHtml(greeting)}</p>` : ""}
                            ${message ? `
                            <div style="background-color:#f6f5f2;border-left:3px solid #5ce1b6;
                                        border-radius:0 6px 6px 0;padding:20px 22px;font-size:14px;
                                        line-height:1.75;color:#12261d;">
                                ${formatMessage(message)}
                            </div>` : ""}
                            ${reference ? `<p style="margin:14px 0 0;font-size:12px;color:#587167;">
                                ${escapeHtml(reference)}</p>` : ""}
                        </td>
                    </tr>

                    ${extraHtml}

                    ${cta ? ctaButton(cta) : ""}

                    <!-- Footer: matches the site footer -->
                    <tr>
                        <td style="background-color:#12261d;padding:26px 32px;color:#cfe0d8;">
                            <p style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-size:17px;
                                      font-weight:600;color:#ffffff;">Tour &amp; Rides Expeditions</p>
                            <p style="margin:0 0 16px;font-size:12px;line-height:1.6;color:#9cbdb1;">
                                Karakoram &amp; Hindu Kush Expeditions &middot; Licensed Northern Pakistan tour operator
                                with our own Islamabad and Gilgit ground teams.
                            </p>
                            <p style="margin:0;font-size:12px;line-height:1.9;color:#cfe0d8;">
                                +92 300 555 0194 (WhatsApp) &nbsp;&middot;&nbsp; hello@safarnorth.pk<br />
                                Office 14, F-7 Markaz, Islamabad
                            </p>
                            <p style="margin:18px 0 0;padding-top:14px;border-top:1px solid #3d4a44;
                                      font-size:11px;color:#587167;">
                                &copy; ${new Date().getFullYear()} Tour &amp; Rides Expeditions. All rights reserved.
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;

    const text = [greeting, message, plainExtra, reference, "Tour & Rides Expeditions | +92 300 555 0194 | hello@safarnorth.pk"]
        .filter(Boolean)
        .join("\n\n");

    return { html, text };
};

/** 1. Customer inquiry reply — contains the exact message the admin typed. */
export const buildReplyEmail = ({ name, code, reply }) =>
    wrapEmail({
        preheader: `A personal reply from Tour & Rides Expeditions regarding ${code}.`,
        eyebrow: "Personal Reply",
        title: "We've replied to your inquiry",
        greeting: `Dear ${name || "Traveler"},`,
        message: reply,
        reference: `Reference: ${code}`,
        cta: { label: "Explore Our Tours", url: `${SITE_URL}/tours` },
    });

/** 2. Custom tour quote — contains the admin's day-by-day plan and inclusions. */
export const buildQuoteEmail = ({ name, code, plan, inclusions, price, total, deposit, travelers }) => {
    const fmt = (n) => `PKR ${Number(n || 0).toLocaleString("en-US")}`;

    const extraHtml = [
        sectionCard("Your Day-by-Day Plan", formatMessage(plan), "#5ce1b6"),
        inclusions ? sectionCard("What's Included", formatMessage(inclusions), "#d84e1b") : "",
        `<tr>
            <td style="padding:0 32px 22px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                       style="background-color:#083c30;border-radius:6px;">
                    <tr>
                        <td style="padding:20px 24px;">
                            <p style="margin:0 0 12px;font-family:Georgia,'Times New Roman',serif;
                                      font-size:18px;color:#ffffff;">Quotation Summary</p>
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                                   style="font-size:13px;color:#cfe0d8;line-height:2.1;">
                                <tr><td>Price per person</td><td align="right" style="color:#ffffff;">${fmt(price)}</td></tr>
                                <tr><td>Travelers</td><td align="right" style="color:#ffffff;">${escapeHtml(travelers)}</td></tr>
                                <tr><td>Total for your group</td><td align="right" style="color:#62deb5;font-weight:700;">${fmt(total)}</td></tr>
                                <tr><td>30% deposit to confirm</td><td align="right" style="color:#ffffff;">${fmt(deposit)}</td></tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>`,
    ].join("");

    const plainExtra = [
        plan,
        inclusions,
        `Price per person: ${fmt(price)}`,
        `Total: ${fmt(total)}`,
        `30% deposit: ${fmt(deposit)}`,
    ].filter(Boolean).join("\n\n");

    return wrapEmail({
        preheader: `Your custom tour quote ${code} from Tour & Rides Expeditions.`,
        eyebrow: "Custom Expedition Quote",
        title: "Your tailored journey is ready",
        greeting: `Dear ${name || "Traveler"},`,
        message: "Thank you for planning your custom trip with us. Our Islamabad operations team has prepared the day-by-day itinerary and quotation below.",
        reference: `Quote Reference: ${code}`,
        extraHtml,
        plainExtra,
        cta: { label: "Ask a Question", url: `${SITE_URL}/contact` },
    });
};

/** 3. Admin password-reset OTP. */
export const buildOtpEmail = ({ otp }) =>
    wrapEmail({
        preheader: "Your one-time password for Tour & Rides admin.",
        eyebrow: "Admin Security",
        title: "Your password reset code",
        greeting: "Hello,",
        message: "Use the one-time code below to reset your admin password. It expires in 10 minutes.",
        extraHtml: `<tr>
            <td style="padding:0 32px 22px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0"
                       style="background-color:#083c30;border-radius:6px;">
                    <tr>
                        <td style="padding:18px 40px;text-align:center;font-family:Arial,Helvetica,sans-serif;
                                  font-size:32px;font-weight:700;letter-spacing:8px;color:#5ce1b6;">
                            ${escapeHtml(otp)}
                        </td>
                    </tr>
                </table>
            </td>
        </tr>`,
        plainExtra: `Your code is ${otp}. It expires in 10 minutes.`,
    });
