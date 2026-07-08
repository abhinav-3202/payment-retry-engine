import mongoose,{Schema} from "mongoose";

const paymentSchema = new Schema({
    userId:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
    currency:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:["pending",
            "processing",
            "retrying",
            "success",
            "failed",
            "exhausted"],
        default:'pending'
    },
    nextRetryAt:{
        type:Date,
    },
    maxAttempts:{
        type:Number,
        default:5
    },
    attemptCount:{
        type:Number,
        default:0
    },
    idempotencyKey:{
        type:String,
        required:true,
        unique:true
    },
    gatewayPaymentId:{
        type:String,
    },
    lastErrorCode:{
        type:String,
    }
},{
    timestamps:true
})

paymentSchema.index({ status: 1 });

paymentSchema.index({ nextRetryAt: 1 });

paymentSchema.index({ idempotencyKey: 1 });


export const Payment = mongoose.model('Payment',paymentSchema);