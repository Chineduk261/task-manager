require('dotenv').config();
const express=require('express')
const cors=require('cors')
const sequelize=require('./config/Db')
require('./model/index')

const app= express()
const PORT = process.env.PORT || 3000;

const allowedOrigins = [
  'https://task-manager-ashen-beta-97.vercel.app',
  'https://task-manager-cb7bfzenl-kc-ee69.vercel.app'
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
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