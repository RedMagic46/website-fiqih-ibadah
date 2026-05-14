exports.handler = async function (event, context) {
    // Hanya izinkan request POST
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: "Method Not Allowed" };
    }

    try {
        const body = JSON.parse(event.body);
        const pesan = `*Saran/Keluhan Baru*\n\n*Nama:* ${body.nama}\n*Email:* ${body.email}\n*No HP Pengirim:* ${body.hp}\n*Pesan:*\n${body.teks}`;

        const response = await fetch("https://api.fonnte.com/send", {
            method: "POST",
            headers: {
                "Authorization": process.env.FONNTE_TOKEN
            },
            body: new URLSearchParams({
                target: "082341479122",
                message: pesan
            })
        });

        const result = await response.json();

        return {
            statusCode: 200,
            body: JSON.stringify(result)
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ status: false, reason: error.message })
        };
    }
};
// a