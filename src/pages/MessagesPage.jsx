import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";

export default function MessagesPage() {
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const [conversations, setConversations] = useState([
    {
      id: 1,
      friend: "Ash",
      messages: ["Hey!", "How’s it going?"],
    },
    {
      id: 2,
      friend: "Jack",
      messages: ["Hi!", "Let's catch up soon!"],
    },
  ]);

  const handleSend = () => {
    if (!selected || message.trim() === "") return;
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === selected.id
          ? { ...conv, messages: [...conv.messages, message] }
          : conv
      )
    );
    setMessage("");
  };

  return (
    <Box sx={{ display: "flex", height: "80vh", p: 2, gap: 2 }}>
      <Box sx={{ width: "30%", border: "1px solid #ddd", borderRadius: 2 }}>
        <Typography variant="h6" sx={{ p: 1 }}>
          Conversations
        </Typography>
        <Divider />
        <List>
          {conversations.map((conv) => (
            <ListItem
              button
              key={conv.id}
              selected={selected?.id === conv.id}
              onClick={() => setSelected(conv)}
            >
              <ListItemText primary={conv.friend} />
            </ListItem>
          ))}
        </List>
      </Box>

      <Box
        sx={{
          flex: 1,
          border: "1px solid #ddd",
          borderRadius: 2,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {selected ? (
          <>
            <Typography variant="h6" sx={{ p: 1 }}>
              Chat with {selected.friend}
            </Typography>
            <Divider />
            <Box sx={{ flex: 1, p: 2, overflowY: "auto" }}>
              {selected.messages.map((msg, i) => (
                <Typography key={i} sx={{ mb: 1 }}>
                  {msg}
                </Typography>
              ))}
            </Box>
            <Box sx={{ p: 1, display: "flex", gap: 1 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <Button variant="contained" onClick={handleSend}>
                Send
              </Button>
            </Box>
          </>
        ) : (
          <Typography sx={{ m: "auto" }} color="text.secondary">
            Select a conversation to start chatting 💬
          </Typography>
        )}
      </Box>
    </Box>
  );
}
