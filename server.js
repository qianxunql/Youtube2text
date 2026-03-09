const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.post('/get-cover', (req, res) => {
  const videoUrl = req.body.videoUrl;
  const videoId = extractVideoId(videoUrl);
  
  if (videoId) {
    const coverUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    res.send({ coverUrl, videoId });
  } else {
    res.send({ error: 'Invalid YouTube URL' });
  }
});

function extractVideoId(url) {
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([\w-]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});