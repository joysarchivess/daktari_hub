// app.post('/api/payment', async (req, res) => {
    const { phone, amount } = req.body;

    if (!phone || !amount) {
        return res.status(400).json({
            success: false,
            message: 'phone and amount required'
        });
    }

    try {
        // CALL DARAJA API HERE (not localhost)
        const darajaResponse = await fetch("https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer YOUR_ACCESS_TOKEN`
            },
            body: JSON.stringify({
                BusinessShortCode: "174379",
                Password: "YOUR_PASSWORD",
                Timestamp: "YOUR_TIMESTAMP",
                TransactionType: "CustomerPayBillOnline",
                Amount: amount,
                PartyA: phone,
                PartyB: "174379",
                PhoneNumber: phone,
                CallBackURL: "https://your-callback-url.com/callback",
                AccountReference: "Test",
                TransactionDesc: "Payment"
            })
        });

        const data = await darajaResponse.json();

        return res.json({
            success: true,
            data
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            error: err.message
        });
    }
});