const DAILY_WINDOW_MS = 24 * 60 * 60 * 1000;
const DAILY_MAX_SESSIONS = 2;
const ipSessions = new Map();

export function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

export function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || '127.0.0.1';
}

export function checkDailySessionLimit(request) {
  const ip = getClientIp(request);
  const now = Date.now();
  const entry = ipSessions.get(ip);

  if (!entry || now > entry.resetAt) {
    ipSessions.set(ip, { count: 1, resetAt: now + DAILY_WINDOW_MS });
    return { allowed: true };
  }

  if (entry.count >= DAILY_MAX_SESSIONS) {
    return { allowed: false };
  }

  entry.count += 1;
  return { allowed: true };
}
