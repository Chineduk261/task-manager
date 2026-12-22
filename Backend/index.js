require('dotenv').config();
const express=require('express')
const cors=require('cors')
const sequelize=require('./config/Db')
require('./model/index')

const app= express()
const PORT = process.env.PORT || 3000;

app.use(cors({origin: [process.env.FRONTEND_URL || 'http://localhost:5173'],
   credentials:true
}));
app.use(express.json())
app.use('/api/users',require('./routes/userRoutes'))
app.use('/api/tasks',require('./routes/taskRoutes'))

app.get('/', function (req,res){res.send('task Api is working')});


async  function start(){
    try {
       await sequelize.authenticate()
       console.log('Neon connected')
       await sequelize.sync({alter:true})
       console.log('tables created')
       app.listen(PORT,function() {
        console.log(`Server is running @ http://localhost:${PORT}`);
       })
    } catch (error) {
       console.log('DB Down'+error.message) 
    }
}
start();