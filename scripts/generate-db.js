import fs from 'fs';
import path from 'path';

const TOTAL_POSTS = 100;
const TOTAL_USERS = 10;

const users = Array.from({ length: TOTAL_USERS }, (_, i) => ({
  id: (i + 1).toString(),
  username: `user_${i + 1}`,
  name: `User ${i + 1}`,
  avatarUrl: `https://i.pravatar.cc/150?u=${i + 1}`
}));

const posts = Array.from({ length: TOTAL_POSTS }, (_, i) => ({
  id: (i + 1).toString(),
  userId: (Math.floor(Math.random() * TOTAL_USERS) + 1).toString(),
  imageUrl: `https://picsum.photos/seed/${i + 1}/600/400`,
  caption: `Post #${i + 1} - This is a randomly generated caption for the feed.`,
  likes: Math.floor(Math.random() * 100),
  isLiked: false
}));

const comments = [
    { id: "1", postId: "1", userId: "2", text: "First comment!" }
];

const db = { posts, users, comments };

fs.writeFileSync(path.resolve('api/db.json'), JSON.stringify(db, null, 2));
console.log('db.json generated with', posts.length, 'posts');
