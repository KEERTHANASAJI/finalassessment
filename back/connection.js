const mongoose=require('mongoose');
mongoose.connect('mongodb+srv://Keerthana:keerthana@cluster0.cqz16.mongodb.net/vimala1?retryWrites=true&w=majority&appName=Cluster0')
.then(()=>console.log('connected'))
.catch((err)=>console.log(err))