const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/budgetTracker')
.then(()=>console.log("MongoDB Connected"));

const Transaction = mongoose.model('Transaction',{
  type:String,
  amount:Number,
  category:String,
  date:{type:Date,default:Date.now}
});

app.post('/transaction', async (req,res)=>{
  const tx = new Transaction(req.body);
  await tx.save();
  res.json(tx);
});

app.get('/transactions', async (req,res)=>{
  const data = await Transaction.find().sort({date:-1});
  res.json(data);
});

app.listen(5000,()=>console.log("Server running on 5000"));