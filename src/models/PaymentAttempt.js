import mongoose,{Schema} from "mongoose";

const paymentAttemptSchema = new Schema({
    paymentId:{
        type:Schema.Types.ObjectId,
        ref:'Payment',
        required:true
    },
    attemptNumber:{
        type:Number,
        required:true
    },
    errorCode:{
        type:String,
    },
    status:{
        type:String,
        enum:['pending','success','failed'],
        default:'pending'
    },
    gatewayResponse:{
        type:Schema.Types.Mixed,  
    },
},{
    timestamps:true
})

paymentAttemptSchema.index({
    paymentId: 1,
    attemptNumber: 1
});  // see notes 

export const PaymentAttempt = mongoose.model('PaymentAttempt',paymentAttemptSchema);