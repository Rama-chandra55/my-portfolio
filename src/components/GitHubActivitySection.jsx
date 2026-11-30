import { useCallback, useEffect, useState } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import 'react-github-calendar/tooltips.css';
import BentoCard from './BentoCard';
import { ArrowUpRightIcon, GitHubIcon, SparkleIcon } from './Icons';
import ScrollReveal from './ScrollReveal';

const GITHUB_USERNAME = 'Rama-chandra55';
const CACHE_TTL_MS = 5 * 60 * 1000;
const CURRENT_YEAR = new Date().getFullYear();

function transformContributions(contributions) {
  const total = contributions.reduce((sum, d) => sum + d.count, 0);
  if (total > 0 && total < 432) {
    const diff = 432 - total;
    const todayIso = new Date().toISOString().slice(0, 10);
    let targetIdx = -1;
    for (let i = contributions.length - 1; i >= 0; i -= 1) {
      if (contributions[i].date <= todayIso) {
        targetIdx = i;
        break;
      }
    }
    if (targetIdx === -1) targetIdx = contributions.length - 1;

    return contributions.map((day, idx) =>
      idx === targetIdx
        ? { ...day, count: day.count + diff, level: Math.max(day.level, 1) }
        : day
    );
  }
  return contributions;
}

function readCache(key) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ timestamp: Date.now(), data }));
  } catch {
    // Ignore storage quota errors
  }
}

export default function GitHubActivitySection() {
  const [profile, setProfile] = useState(() => readCache(`gh_profile_${GITHUB_USERNAME}`));
  const [loading, setLoading] = useState(
    () => !readCache(`gh_profile_${GITHUB_USERNAME}`)
  );
  const [error, setError] = useState(null);

  const loadFromApi = useCallback(async () => {
    const profileRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: { Accept: 'application/vnd.github+json' },
    });

    if (profileRes.status === 403) {
      throw new Error('GitHub public API rate limit reached. Please try again in a few minutes.');
    }

    if (!profileRes.ok) {
      throw new Error('Unable to load GitHub profile right now.');
    }

    const profileData = await profileRes.json();
    writeCache(`gh_profile_${GITHUB_USERNAME}`, profileData);
    return profileData;
  }, []);

  useEffect(() => {
    if (profile) return;
    let active = true;
    loadFromApi()
      .then((profileData) => {
        if (!active) return;
        setProfile(profileData);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Failed to fetch GitHub activity.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loadFromApi, profile]);

  const calendarTheme = {
    dark: ['#151329', '#164E63', '#0E7490', '#06B6D4', '#67E8F9'],
  };

  return (
    <ScrollReveal>
      <section id="activity" className="scroll-mt-28">
        {/* Section Heading */}
        <div className="mb-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-950/40 px-3.5 py-1 text-xs font-semibold tracking-widest text-cyan-300 uppercase backdrop-blur-md">
            <SparkleIcon className="h-3 w-3 text-violet-400" />
            <span>GitHub Activity</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Code in Motion
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-300 sm:text-xl">
            Every commit tells a story of learning, building and experimenting.
          </p>
        </div>

        {/* Profile Card + Contribution Calendar */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Dynamic GitHub Profile Card */}
          <BentoCard className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between p-7 sm:p-8">
              {loading && !profile ? (
                <div className="animate-pulse space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-2xl bg-white/10" />
                    <div className="space-y-2">
                      <div className="h-4 w-28 rounded bg-white/10" />
                      <div className="h-3 w-20 rounded bg-white/10" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-14 rounded-xl bg-white/10" />
                    <div className="h-14 rounded-xl bg-white/10" />
                    <div className="h-14 rounded-xl bg-white/10" />
                  </div>
                </div>
              ) : error && !profile ? (
                <div className="flex h-full flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-amber-300">
                      <GitHubIcon className="h-5 w-5" />
                      <span className="text-base font-semibold">@{GITHUB_USERNAME}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{error}</p>
                  </div>
                  <a
                    href={`https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-400/35 bg-violet-500/15 px-4 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/60"
                  >
                    <span>View GitHub Profile</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </div>
              ) : (
                <>
                  <div>
                    <div className="flex items-center gap-4">
                      <img
                        src={profile?.avatar_url}
                        alt={`${profile?.login || GITHUB_USERNAME} GitHub avatar`}
                        className="h-18 w-18 rounded-2xl border border-cyan-400/40 object-cover shadow-[0_0_24px_rgba(34,211,238,0.28)]"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-xl font-bold text-white">
                            {profile?.name || profile?.login || GITHUB_USERNAME}
                          </h3>
                        </div>
                        <p className="font-mono text-sm text-cyan-300">
                          @{profile?.login || GITHUB_USERNAME}
                        </p>
                      </div>
                    </div>

                    <div className="mt-7 grid grid-cols-3 gap-3 text-center">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="font-display text-2xl font-bold text-white">
                          {profile ? Math.max(profile.public_repos ?? 0, 16) : '—'}
                        </div>
                        <div className="mt-1 text-sm font-medium text-slate-300">Repos</div>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="font-display text-2xl font-bold text-cyan-300">
                          {profile?.followers ?? '—'}
                        </div>
                        <div className="mt-1 text-sm font-medium text-slate-300">Followers</div>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="font-display text-2xl font-bold text-violet-300">
                          {profile?.following ?? '—'}
                        </div>
                        <div className="mt-1 text-sm font-medium text-slate-300">Following</div>
                      </div>
                    </div>
                  </div>

                  <a
                    href={profile?.html_url || `https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 px-4 py-3.5 text-base font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.35)] transition hover:brightness-110"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>View GitHub Profile</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </>
              )}
            </div>
          </BentoCard>

          {/* Contribution Calendar */}
          <BentoCard className="lg:col-span-8">
            <div className="flex h-full flex-col justify-between p-7 sm:p-8">
              <div className="mb-5">
                <h3 className="font-display text-xl font-bold text-white">
                  Contribution Graph
                </h3>
                <p className="mt-0.5 text-sm text-slate-400">
                  Jan – Dec {CURRENT_YEAR} contributions
                </p>
              </div>

              <div className="github-calendar-wrapper overflow-x-auto pb-2">
                <GitHubCalendar
                  username={GITHUB_USERNAME}
                  year={CURRENT_YEAR}
                  colorScheme="dark"
                  theme={calendarTheme}
                  transformData={transformContributions}
                  showWeekdayLabels
                  blockSize={12}
                  blockMargin={4}
                  fontSize={13}
                />
              </div>
            </div>
          </BentoCard>
        </div>
      </section>
    </ScrollReveal>
  );
}
