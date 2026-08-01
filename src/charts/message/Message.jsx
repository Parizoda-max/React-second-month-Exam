import {
  Avatar,
  Badge,
  Box,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from "@mui/material";

const messages = [
  {
    name: "Dr. Lila Ramirez",
    text: "Please ensure the monthly attendance report is accurate before the April 30th deadline.",
    time: "9:00 AM",
    badge: 0,
  },
  {
    name: "Ms. Heather Morris",
    text: "Don't forget the staff training on digital tools scheduled for May 5th.",
    time: "10:15 AM",
    badge: 4,
  },
  {
    name: "Mr. Carl Jenkins",
    text: "Budget review meeting for the next fiscal year is on April 28th at 10 AM.",
    time: "2:00 PM",
    badge: 0,
  },
  {
    name: "Officer Dan Brooks",
    text: "Review the updated security protocols effective May 1st.",
    time: "3:10 PM",
    badge: 2,
  },
  {
    name: "Ms. Tina Goldberg",
    text: "Reminder: Major IT system upgrade on May 8th from 1 PM to 4 PM.",
    time: "5:00 PM",
    badge: 6,
  },
];

export default function Messages() {
  return (
    <Card
      sx={{
        width: 382,
        borderRadius: 3,
        boxShadow: "0 2px 10px rgba(0,0,0,.08)",
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography fontWeight={700} fontSize={22}>
            Messages
          </Typography>

          <Typography
            sx={{
              color: "#9e9e9e",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            View All
          </Typography>
        </Box>

        <List sx={{ p: 0 }}>
          {messages.map((item, index) => (
            <ListItem
              key={index}
              disableGutters
              sx={{
                alignItems: "flex-start",
                py: 1.5,
              }}
              secondaryAction={
                item.badge > 0 ? (
                  <Badge badgeContent={item.badge} color="secondary" />
                ) : null
              }
            >
              <ListItemAvatar>
                <Avatar
                  sx={{
                    width: 50,
                    height: 50,
                    bgcolor: "#D9D9D9",
                  }}
                />
              </ListItemAvatar>

              <ListItemText
                primary={
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      width: "100%",
                    }}
                  >
                    <Typography fontWeight={700} fontSize={16}>
                      {item.name}
                    </Typography>

                    <Typography color="gray" fontSize={12}>
                      {item.time}
                    </Typography>
                  </Box>
                }
                secondary={
                  <Typography sx={{ fontSize: 13, color: "gray", mt: 0.5 }}>
                    {item.text}
                  </Typography>
                }
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}
