import { DurableObject } from "cloudflare:workers";

function viennaDay(now=new Date()){
  return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Vienna',year:'numeric',month:'2-digit',day:'2-digit'}).format(now)
}

// Vienna midnight is 22:00 or 23:00 UTC on the preceding calendar date.
function rollover(day) {
  const early = Date.parse(day + "T22:00:00Z");
  return viennaDay(new Date(early)) === day ? early + 3600000 : early;
}

export class DailyScores extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS totals (day TEXT, points INTEGER, entries INTEGER, PRIMARY KEY(day,points))");
  }

  async scores(day, points) {
    if (day !== viennaDay()) return null;
    if (points !== null) {
      // Only aggregate counts go into storage. No individual results or request metadata.
      if ((await this.ctx.storage.getAlarm()) !== rollover(day)) {
        await this.ctx.storage.setAlarm(rollover(day));
      }
      if (day !== viennaDay()) return null;
      this.sql.exec("INSERT INTO totals VALUES (?, ?, 1) ON CONFLICT(day,points) DO UPDATE SET entries=entries+1", day, points);
    }
    return this.sql.exec("SELECT points, entries FROM totals WHERE day=? ORDER BY points DESC", day).toArray();
  }

  async alarm() {
    this.sql.exec("DELETE FROM totals WHERE day < ?", viennaDay());
  }
}

function reply(data, status=200) {
  return Response.json(data, {status, headers:{"Cache-Control":"no-store"}});
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/daily" || url.search) return reply(null,404);
    const day = viennaDay();
    let points = null;
    if (request.method === "POST") {
      if (request.headers.get("Origin") !== url.origin) return reply(null,403);
      if (request.headers.get("Content-Type") !== "application/json" ||
          !(Number(request.headers.get("Content-Length")) > 0) ||
          Number(request.headers.get("Content-Length")) > 96) return reply(null,400);
      const data = await request.json().catch(()=>null);
      if (!data || Object.keys(data).length !== 2 || !Number.isInteger(data.points) ||
          data.points < 0 || data.points > 100 || data.points % 5 !== 0) return reply(null,400);
      if (data.day !== day) return reply(null,409);
      points = data.points;
    } else if (request.method !== "GET") return reply(null,405);
    const scores = env.SCORES.getByName("daily");
    const rows = await scores.scores(day,points);
    return rows ? reply({day,rows}) : reply(null,409);
  }
};
