import React, { useState } from "react";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
  Avatar,
  Chip,
  Divider,
} from "@mui/material";

export default function HomePage() {
  const [text, setText] = useState("");
  const [posts, setPosts] = useState([
    { id: 1, text: "Hello everyone 👋", likes: 3, author: "Alex" },
    { id: 2, text: "Just had a great coffee ☕", likes: 5, author: "Sam" },
  ]);

  const topics = ["#ReactJS", "#WebDev", "#AI", "#Coding", "#Design"];

  const handlePost = () => {
    if (!text.trim()) return;
    setPosts([{ id: Date.now(), text, likes: 0, author: "You" }, ...posts]);
    setText("");
  };

  const handleLike = (id) =>
    setPosts(
      posts.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box textAlign="center" mb={3}>
        <Typography variant="h5" fontWeight={700}>
          🌟 Community Feed
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Share your thoughts and see what others are posting!
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 2, mb: 2 }}>
            <Stack spacing={2} fullWidth>
              <TextField
                placeholder="What's on your mind?"
                value={text}
                onChange={(e) => setText(e.target.value)}
                multiline
                minRows={2}
                fullWidth
              />
              <Button variant="contained" onClick={handlePost}>
                Post
              </Button>
            </Stack>
          </Card>

          <Stack spacing={2}>
            {posts.map((post) => (
              <Card key={post.id}>
                <CardContent>
                  <Stack direction="row" spacing={2}>
                    <Avatar>{post.author.charAt(0)}</Avatar>
                    <Box flex={1}>
                      <Typography fontWeight={600}>{post.author}</Typography>
                      <Typography variant="body2" sx={{ my: 1 }}>
                        {post.text}
                      </Typography>
                      <Button size="small" onClick={() => handleLike(post.id)}>
                        👍 Like ({post.likes})
                      </Button>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 2, mb: 2 }}>
            <Typography variant="h6" mb={1}>
              🔥 Trending Topics
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {topics.map((topic) => (
                <Chip key={topic} label={topic} clickable size="small" />
              ))}
            </Stack>
          </Card>

          <Card sx={{ p: 2 }}>
            <Typography variant="h6" mb={1}>
              👥 Suggested People
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar>A</Avatar>
              <Box flex={1}>
                <Typography fontWeight={600}>Alex Johnson</Typography>
                <Typography variant="caption" color="text.secondary">
                  Frontend Dev
                </Typography>
              </Box>
              <Button size="small" variant="outlined">
                Follow
              </Button>
            </Stack>
          </Card>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      <Typography
        variant="caption"
        display="block"
        textAlign="center"
        color="text.secondary"
      >
        © 2025 Snapshot
      </Typography>
    </Container>
  );
}
