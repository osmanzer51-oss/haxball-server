const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Haxball server çalışıyor");
});

app.listen(process.env.PORT || 3000);

const HBInit = require("haxball-headless");

const room = HBInit({
  roomName: "Render Haxball Oda",
  maxPlayers: 16,
  public: true,
  noPlayer: true
});

room.onPlayerJoin = (player) => {
  room.sendChat(player.name + " katıldı");
};
