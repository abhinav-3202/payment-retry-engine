import mongoose,{Schema} from "mongoose";

const webhookEventSchema = new Schema({
    gatewayEventId:{
        type:String,
        required:true,
        unique:true
    },
    eventType:{
        type:String,
        required:true
    },
    payload:{
        type:Schema.Types.Mixed, // because webhooks payloads vary by event type 
        required:true
    },
    processed:{
        type:Boolean,
        default:false
    },
    receivedAt:{
        type:Date,
        default:Date.now
    }
})

webhookEventSchema.index({gatewayEventId: 1});

export const WebhookEvent = mongoose.model('WebhookEvent', webhookEventSchema);