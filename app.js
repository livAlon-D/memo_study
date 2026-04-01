const express = require('express');
const mongoose = require('mongoose');
const Memo = require('./models/Memo');

const app = express();
require('dotenv').config(); //singleton 패턴으로 .env 파일을 읽어오는 모듈

const dns = require('dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);



// 설정 (ejs, static files)
app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

const dbURI = process.env.MONGODB_URI;

mongoose.connect(dbURI)
    .then(() => console.log("DB 연결 성공"))
    .catch(err => console.log("DB 연결 에러: ", err));

app.get('/', async (req, res) => {
    try {
        const memos = await Memo.find().sort({ date: -1 }); //최신순 정렬
        res.render('index', { memos: memos });
    } catch (error) {
        res.status(500).send("데이터를 불러오는데 실패했습니다.");
    }
    
});



app.post('/memos', async (req, res) =>{
    try {
        const newMemo = new Memo({
            content: req.body.content
        });

        await newMemo.save();
        res.redirect('/'); //저장 후 홈으로 돌아가기

    } catch (error) {
        res.status(400).send('메모 저장 중 에러발생');
    }
})

app.post('/memos/delete/:id', async (req, res) => {
    try {
        await Memo.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (error) {
        res.status(500).send("삭제 실패");
    }
})


app.listen(3000, ()=> {
    console.log(`서버가 http://localhost:3000 에서 실행 중입니다.`);
});
s

