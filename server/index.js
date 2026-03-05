const exprees = require('express');
const app = exprees();
const port = 8000

app.use(exprees.urlencoded({extended: true}));
app.use(exprees.json());
app.use(exprees.static('public'));

app.post('/api/form-post', (request, response) => {
    let name = request.body.name ||"";
    let email = request.body.email ||"";
    let message = request.body.message ||"";
    
    let text = `
        <table border="1">
            <caption>ข้อมูลที่ส่งขึ้นไป</caption>
            <tr><td>ชื่อ: </td><td>${name}</td></tr>
            <tr><td>อีเมล: </td><td>${email}</td></tr>
            <tr><td>ข้อความ: </td><td>${message}</td></tr>
            </table>
        `
        response.send(text)
})

app.listen(port, () => {
    console.log("Server listening on port " + port);
});