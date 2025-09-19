const app = require('express');

mongoose.connect(
  "mongodb+srv://harshil:Harshil@123@cluster0.bgqocff.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
);

app.listen(3000,() => {
    console.log('Port running on : 3000');
});

