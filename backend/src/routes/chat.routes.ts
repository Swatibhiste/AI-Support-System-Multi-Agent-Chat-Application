// import { Hono } from "hono";
// import { chatController } from "../controllers/chat.controller";

// const chatRoutes = new Hono();

// chatRoutes.post("/messages", chatController);

// export default chatRoutes;

// import { getConversationController } from "../controllers/chat.controller";

// chatRoutes.get("/conversations/:id", getConversationController);

import { Hono } from "hono";
import { chatController, getConversationController } from "../controllers/chat.controller";

const chatRoutes = new Hono();

chatRoutes.post("/messages", chatController);
chatRoutes.get("/conversations/:id", getConversationController);

export default chatRoutes;
