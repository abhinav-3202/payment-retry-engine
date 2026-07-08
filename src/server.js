import dotenv from 'dotenv';
dotenv.config({path:'./.env'});
import {app} from './app.js';
import {connectDB} from './config/db.js';

connectDB()
.then(()=>{
    app.on('error', (error) => {
        console.error(`Server error: ${error.message}`);
        throw error;
    })
    app.listen(process.env.PORT || 5000, () => {
        console.log(`Server running on port ${process.env.PORT || 5000}`);
    })
})
.catch((error) => {
    console.error(`Error connecting to the database: ${error.message}`);
    process.exit(1);
})