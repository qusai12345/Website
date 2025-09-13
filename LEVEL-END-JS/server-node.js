import express from 'express';
import path from 'path';
import fs from 'fs';
import { url } from 'inspector';

var app = express();
const pathf = process.cwd(); //  المسار الحالي للملف

/*
// Middleware للتحقق من الوصول المباشر إلى user.json
app.use((req, res, next) => {
    if (req.url === '/user.json') {
        return res.status(403).send('Access to this file is forbidden');
    }
    next();
});
*/

// المسار للصفحة الرئيسية
app.get('/', (req, res) => {
    res.sendFile(path.join(pathf, 'index.html'));
});

// تقديم جميع الملفات داخل مجلد  (ملفات HTML أو أي ملفات أخرى)
app.use('/LEVEL-END-JS', express.static(path.join(pathf, 'LEVEL-END-JS')));

app.use('/', express.static(path.join(pathf)));

app.use('/images', express.static(path.join(pathf, 'images')));

// تقديم ملفات الـ CSS و JavaScript
app.use(express.static(path.join(pathf)));  // سيقوم بتقديم ملفات مثل style.css و script.js من الجذر

// معالجة البيانات وإدراجها في ملف JSON
app.use(express.json());  // لتفسير بيانات JSON الواردة

app.post('/save-data', (req, res) => {
    const userData = req.body;

    // تحديد المسار الذي سيتم حفظ البيانات فيه
    const filePath = path.join(pathf, 'user.json');

    // قراءة الملف السابق (إذا كان موجودًا)
    fs.readFile(filePath, 'utf8', (err, data) => {
        let jsonData = [];
        if (!err && data) {
            jsonData = JSON.parse(data);
        }

        // إضافة البيانات الجديدة إلى الملف
        jsonData.push(userData);

        // كتابة البيانات في الملف
        fs.writeFile(filePath, JSON.stringify(jsonData, null, 2), (err) => {
            if (err) {
                return res.status(500).send('Error saving data');
            }
            res.status(200).json({ message: 'Data saved successfully!' });
        });
    });
});


app.listen(5000, () => {
    console.log('http://127.0.0.1:5000');
});

