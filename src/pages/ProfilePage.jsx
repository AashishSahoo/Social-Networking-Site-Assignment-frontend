import React, { useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Button,
  TextField,
  Grid,
  Card,
  CardContent,
  Stack,
} from "@mui/material";
import bgImage from "../assets/bg.png";

export default function UserProfilePage() {
  const [bio, setBio] = useState("Frontend Developer | Tech Enthusiast ");
  const [posts] = useState([
    { id: 1, text: "Just finished a cool project! 🚀" },
    { id: 2, text: "Enjoying a rainy evening 🌧️" },
  ]);

  const friends = [
    {
      id: 1,
      name: "Ash",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=60",
    },
    {
      id: 2,
      name: "Jack",
      img: "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1200&q=60",
    },
    {
      id: 3,
      name: "Leo",
      img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=60",
    },
  ];

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Box
        sx={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: 200,
          borderRadius: 2,
        }}
      />

      <Box sx={{ mt: -6, ml: 2, display: "flex", alignItems: "center" }}>
        <Avatar
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=60"
          sx={{
            width: 100,
            height: 100,
            border: "3px solid white",
            mr: 2,
          }}
        />
        <Box>
          <Typography sx={{ color: "#fff" }} variant="h5">
            Ashish Sahoo
          </Typography>

          <Typography
            sx={{ color: "#fff", mb: 1 }}
            variant="body2"
            color="text.secondary"
          >
            {bio}
          </Typography>

          <Button variant="outlined" sx={{ mt: 1 }}>
            Edit Profile
          </Button>
        </Box>
      </Box>

      <Box sx={{ mt: 3 }}>
        <Typography variant="h6">Friends</Typography>
        <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
          {friends.map((f) => (
            <Box key={f.id} sx={{ textAlign: "center" }}>
              <Avatar src={f.img} />
              <Typography variant="body2">{f.name}</Typography>
            </Box>
          ))}
        </Stack>
      </Box>

      <Box sx={{ mt: 3 }}>
        <Typography variant="h6">Posts</Typography>
        {posts.map((p) => (
          <Card key={p.id} sx={{ mt: 1 }}>
            <CardContent>
              <Typography>{p.text}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
