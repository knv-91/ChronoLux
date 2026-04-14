import express from "express";
import axios from "axios";

const router = express.Router();

const base =
  "https://api-m.sandbox.paypal.com";

// 🔐 get access token
const getAccessToken = async () => {
  const auth = Buffer.from(
    `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_SECRET}`
  ).toString("base64");

  const { data } = await axios.post(
    `${base}/v1/oauth2/token`,
    "grant_type=client_credentials",
    {
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type":
          "application/x-www-form-urlencoded"
      }
    }
  );

  return data.access_token;
};

// ✅ create order
router.post("/create-order", async (req, res) => {
  try {
    const { total } = req.body;

    const accessToken = await getAccessToken();

    const { data } = await axios.post(
      `${base}/v2/checkout/orders`,
      {
        intent: "CAPTURE",
        purchase_units: [
          {
            amount: {
              currency_code: "USD",
              value: total.toFixed(2)
            }
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      }
    );

    res.json(data);
  } catch (err) {
    console.log(err.response?.data || err);
    res.status(500).json({
      msg: "PayPal create order failed"
    });
  }
});

// ✅ capture payment
router.post("/capture-order/:id", async (req, res) => {
  try {
    const accessToken = await getAccessToken();

    const { data } = await axios.post(
      `${base}/v2/checkout/orders/${req.params.id}/capture`,
      {},
      {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      }
    );

    res.json(data);
  } catch (err) {
    console.log(err.response?.data || err);
    res.status(500).json({
      msg: "PayPal capture failed"
    });
  }
});

export default router;