import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Stack,
  Avatar,
  Button,
  IconButton,
  TextField,
  Chip,
} from "@mui/material";
import { Favorite, Chat, Share } from "@mui/icons-material";

export default function HomePage() {
  const featured = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=60",
      title: "Welcome to Snapshot",
      desc: "Your hub for sharing stories, photos, and creativity.",
    },
  ];

  const posts = [
    {
      id: 1,
      author: "Alex Johnson",
      avatar: "A",
      text: "Loving this new community vibe! ✨",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=60",
    },
    {
      id: 2,
      author: "Sarah Parker",
      avatar: "S",
      text: "A beautiful sunset to end the day 🌅",
      image:
        "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1200&q=60",
    },
  ];

  const topics = ["#ReactJS", "#WebDev", "#AI", "#Design", "#Creativity"];

  return (
    <Box
      sx={{
        bgcolor: "#f5f6fa",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: { xs: 200, md: 300 },
          position: "relative",
        }}
      >
        <CardMedia
          component="img"
          image={featured[0].image}
          alt="Banner"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.8)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "#fff",
            textAlign: "center",
          }}
        >
          <Typography variant="h4" fontWeight={700}>
            {featured[0].title}
          </Typography>
          <Typography variant="body1">{featured[0].desc}</Typography>
        </Box>
      </Box>

      {/* Main Feed Section */}
      <Box sx={{ flex: 1, px: { xs: 2, sm: 3, md: 5 }, py: 4 }}>
        <Grid container spacing={3}>
          {/* Left - Feed */}
          <Grid item xs={12} md={8}>
            {/* Create Post */}
            <Card sx={{ p: 2, mb: 3, borderRadius: 2, boxShadow: 2 }}>
              <Typography fontWeight={600} mb={1}>
                Create a Post
              </Typography>
              <TextField
                placeholder="What's on your mind?"
                multiline
                minRows={2}
                fullWidth
                sx={{ mb: 2 }}
              />
              <Stack direction="row" justifyContent="space-between">
                <Stack direction="row" spacing={1}>
                  <Button variant="outlined" size="small">
                    Add Image
                  </Button>
                  <Button variant="outlined" size="small">
                    Add Video
                  </Button>
                </Stack>
                <Button variant="contained" size="small">
                  Post
                </Button>
              </Stack>
            </Card>

            {/* Posts */}
            <Stack spacing={3}>
              {posts.map((post) => (
                <Card key={post.id} sx={{ borderRadius: 2, boxShadow: 3 }}>
                  <CardContent>
                    <Stack
                      direction="row"
                      spacing={2}
                      alignItems="center"
                      mb={1}
                    >
                      <Avatar>{post.avatar}</Avatar>
                      <Typography fontWeight={600}>{post.author}</Typography>
                    </Stack>
                    <Typography variant="body2" mb={2}>
                      {post.text}
                    </Typography>
                    <CardMedia
                      component="img"
                      image={post.image}
                      alt={post.author}
                      sx={{
                        borderRadius: 2,
                        height: { xs: 200, md: 300 },
                        objectFit: "cover",
                      }}
                    />
                    <Stack direction="row" spacing={2} mt={1}>
                      <IconButton size="small">
                        <Favorite color="error" />
                      </IconButton>
                      <IconButton size="small">
                        <Chat color="action" />
                      </IconButton>
                      <IconButton size="small">
                        <Share color="primary" />
                      </IconButton>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Grid>

          {/* Right - Trending Topics */}
          <Grid item xs={12} md={4}>
            <Card sx={{ p: 2, borderRadius: 2, boxShadow: 2 }}>
              <Typography variant="h6" fontWeight={700} mb={1}>
                🔥 Trending Topics
              </Typography>
              <Stack direction="row" flexWrap="wrap" gap={1}>
                {topics.map((topic) => (
                  <Chip
                    key={topic}
                    label={topic}
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                ))}
              </Stack>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          textAlign: "center",
          py: 2,
          bgcolor: "#fff",
          borderTop: "1px solid #ddd",
        }}
      >
        <Typography variant="caption" color="text.secondary">
          © 2025 Snapshot
        </Typography>
      </Box>
    </Box>
  );
}
