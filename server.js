const app = express();
const port = 3000;

app.get('/about', (req, res) => {
   res.sendFile(path.join(__dirname,'./server.html'));
})
app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}/about`)
})