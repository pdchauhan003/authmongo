import mg from 'mongoose'

mg.connect('mongodb://127.0.0.1:27017/authNext')
.then(()=>{console.log('MongoDb connection success...')})
.catch((error)=>{console.log('MongoDb connection Error',error)})

const userSchema=new mg.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    number:{type:Number,required:true},
    password:{type:String,required:true}
})

const modelUser=mg.models.modelUser || mg.model('modelUser', userSchema);

export {modelUser}