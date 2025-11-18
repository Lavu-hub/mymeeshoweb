const express = require('express');
const cors=require('cors')
const app = express();
const port=3000;
app.use(cors());
const indexRouter=require('./routes/index1')

app.use(express.json());
app.use('/',indexRouter);
    


app.listen(3000, () => {
  console.log(`Example app listening on port 3000`);
});
