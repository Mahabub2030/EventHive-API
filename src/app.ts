import  express  from "express";


const app = express();


app.get('/', (req, res) => {
 console.log('hello world');
});
app.listen(3000);
