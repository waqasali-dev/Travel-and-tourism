import pkg from "whatsapp-web.js";
import qrcode from "qrcode-terminal";

const { Client, LocalAuth } = pkg;

const client = new Client({ authStrategy: new LocalAuth() });

let isReady = false;

client.on("qr", (qr) => {
    console.log("Scan this with WhatsApp > Linked devices:");
    qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
    isReady = true;
    console.log("WhatsApp is ready");
});

client.on("disconnected", () => {
    isReady = false;
    console.log("WhatsApp disconnected. Restart the server.");
});

client.initialize().catch((error) => console.log("WhatsApp error:", error.message));

export const sendWhatsApp = async (phone, text) => {
    if (!isReady || !phone) return false;

    try {
        const number = phone.replace(/\D/g, "").replace(/^00/, "").replace(/^0/, "92");

        const chat = await client.getNumberId(number);
        if (!chat) return false;

        await client.sendMessage(chat._serialized, text);
        return true;
    } catch (error) {
        console.log("WhatsApp send failed:", error.message);
        return false;
    }
};