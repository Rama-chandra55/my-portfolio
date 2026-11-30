import crypto from 'node:crypto';
import { AccessToken, RoomAgentDispatch, RoomConfiguration } from 'livekit-server-sdk';
import { checkDailySessionLimit, json } from './_lib.js';

const DAILY_LIMIT_MESSAGE =
  'Daily demo limit reached (2 sessions/day). Feel free to explore the portfolio or reach out to Rama directly!';

export async function POST(request) {
  const rate = checkDailySessionLimit(request);
  if (!rate.allowed) {
    return json({ error: DAILY_LIMIT_MESSAGE }, 429);
  }

  const serverUrl = process.env.LIVEKIT_URL;
  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;
  const agentName = process.env.LIVEKIT_AGENT_NAME || 'assistant-6e3';

  if (!serverUrl || !apiKey || !apiSecret) {
    return json(
      {
        error:
          'LiveKit credentials missing. Set LIVEKIT_URL, LIVEKIT_API_KEY, and LIVEKIT_API_SECRET in .env.',
      },
      500
    );
  }

  try {
    const roomName = `orbit-${crypto.randomUUID()}`;
    const participantIdentity = `visitor-${crypto.randomUUID().slice(0, 8)}`;

    const at = new AccessToken(apiKey, apiSecret, {
      identity: participantIdentity,
      name: 'Portfolio Visitor',
      ttl: '4m',
    });

    at.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canPublishData: true,
      canSubscribe: true,
    });

    at.roomConfig = new RoomConfiguration({
      agents: [
        new RoomAgentDispatch({
          agentName,
        }),
      ],
    });

    const participantToken = await at.toJwt();

    return json({ serverUrl, participantToken, roomName }, 200);
  } catch (err) {
    return json({ error: err?.message || 'Unable to create LiveKit session.' }, 500);
  }
}
