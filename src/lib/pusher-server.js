import Pusher from "pusher";

export function getPusherServer() {
  const id = process.env.PUSHER_APP_ID;
  const key = process.env.PUSHER_KEY;
  const secret = process.env.PUSHER_SECRET;
  const cluster = process.env.PUSHER_CLUSTER;
  if (!id || !key || !secret || !cluster) return null;

  return new Pusher({
    appId: id,
    key,
    secret,
    cluster,
    useTLS: true,
  });
}
