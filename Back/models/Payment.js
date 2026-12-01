const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
{
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },

    order: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Order",
        required: true,
        index: true
    },

    amount: {
        type: Number,
        required: true,
        min: 0
    },

    currency: {
        type: String,
        default: "EGP"
    },

    paymentMethod: {
        type: String,
        enum: ["cod", "card", "paypal", "fawry", "vodafone_cash", "paymob"],
        required: true
    },

    status: {
        type: String,
        enum: [
            "pending",
            "processing",
            "paid",
            "failed",
            "refunded"
        ],
        default: "pending",
        index: true
    },

    provider: {
        type: String,
        enum: ["stripe", "paypal", "paymob", "fawry", "vodafone_cash", "manual"],
        default: "manual"
    },

    providerReference: {
        type: String,
        trim: true,
        index: true,
        default: null
    },

    transactionId: {
        type: String,
        index: true
    },

    paymentResult: {
        id: String,
        status: String,
        email: String,
        updateTime: String
    },

    paidAt: {
        type: Date
    },

    failedAt: {
        type: Date
    },

    refundedAt: {
        type: Date
    },

    refundReason: {
        type: String,
        trim: true,
        maxlength: 500,
        default: ""
    },

    webhookEvents: {
        type: [
            {
                eventId: String,
                eventType: String,
                receivedAt: Date
            }
        ],
        default: []
    }
},
{
    timestamps: true
});

paymentSchema.index({ user: 1, createdAt: -1 });

const Payment = mongoose.model("Payment", paymentSchema);
module.exports = Payment;


// const mongoose = require("mongoose");

// const paymentSchema = new mongoose.Schema(
//   {
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//       index: true,
//     },

//     order: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Order",
//       required: true,
//       index: true,
//     },

//     amount: {
//       type: Number,
//       required: true,
//       min: 0,
//     },

//     currency: {
//       type: String,
//       default: "EGP",
//       uppercase: true,
//       trim: true,
//     },

//     // How the customer pays.
//     paymentMethod: {
//       type: String,
//       enum: [
//         "cod",
//         "card",
//         "wallet",
//         "fawry",
//         "paypal",
//       ],
//       required: true,
//     },

//     // The payment gateway or service handling the transaction.
//     provider: {
//       type: String,
//       enum: [
//         "manual",
//         "paymob",
//         "stripe",
//         "paypal",
//         "fawry",
//       ],
//       default: "manual",
//       required: true,
//     },

//     status: {
//       type: String,
//       enum: [
//         "pending",
//         "processing",
//         "paid",
//         "failed",
//         "cancelled",
//         "partially_refunded",
//         "refunded",
//       ],
//       default: "pending",
//       index: true,
//     },

//     providerReference: {
//       type: String,
//       trim: true,
//       default: null,
//     },

//     transactionId: {
//       type: String,
//       trim: true,
//       default: null,
//     },

//     paymentResult: {
//       id: String,
//       status: String,
//       email: String,
//       updateTime: String,
//     },

//     paidAt: {
//       type: Date,
//       default: null,
//     },

//     failedAt: {
//       type: Date,
//       default: null,
//     },

//     cancelledAt: {
//       type: Date,
//       default: null,
//     },

//     refundedAt: {
//       type: Date,
//       default: null,
//     },

//     refundReason: {
//       type: String,
//       trim: true,
//       maxlength: 500,
//       default: "",
//     },

//     refundedAmount: {
//       type: Number,
//       min: 0,
//       default: 0,
//     },

//     webhookEvents: {
//       type: [
//         {
//           eventId: {
//             type: String,
//             required: true,
//           },

//           eventType: {
//             type: String,
//             required: true,
//           },

//           receivedAt: {
//             type: Date,
//             default: Date.now,
//           },
//         },
//       ],
//       default: [],
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// // Query payment history for a user.
// paymentSchema.index({ user: 1, createdAt: -1 });

// // Query payments belonging to an order.
// paymentSchema.index({ order: 1, createdAt: -1 });

// // Prevent duplicate provider references when they exist.
// paymentSchema.index(
//   { provider: 1, providerReference: 1 },
//   {
//     unique: true,
//     partialFilterExpression: {
//       providerReference: { $type: "string" },
//     },
//   }
// );

// const Payment = mongoose.model("Payment", paymentSchema);

// module.exports = Payment;
