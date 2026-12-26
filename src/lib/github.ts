"use client";

import { useEffect, useState } from "react";
import { DATA } from "@/data/portfolio";
import type { GitHubUser, Repo } from "./types";

export interface GitHubState {
  status: "loading" | "ready" | "error";
  user: GitHubUser | null;
  repos: Repo[];
}

let request: Promise<{ user: GitHubUser; repos: Repo[] }> | null = null;

async function getJSON<T>(url: string): Promise<T> {
  try {
    const cached = sessionStorage.getItem(url);
    if (cached) return JSON.parse(cached) as T;
  } catch {
    /* storage unavailable */
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const data = (await res.json()) as T;
  try {
    sessionStorage.setItem(url, JSON.stringify(data));
  } catch {
    /* storage full or unavailable */
  }
  return data;
}

function load() {
  const api = `https://api.github.com/users/${DATA.github}`;
  request ??= Promise.all([getJSON<GitHubUser>(api), getJSON<Repo[]>(`${api}/repos?sort=pushed&per_page=100`)])
    .then(([user, repos]) => ({ user, repos }))
    .catch((error) => {
      request = null;
      throw error;
    });
  return request;
}

/** Public, unauthenticated GitHub data, shared by every component on the page. */
export function useGitHub(): GitHubState {
  const [state, setState] = useState<GitHubState>({ status: "loading", user: null, repos: [] });

  useEffect(() => {
    let alive = true;
    load()
      .then(({ user, repos }) => alive && setState({ status: "ready", user, repos }))
      .catch(() => alive && setState({ status: "error", user: null, repos: [] }));
    return () => {
      alive = false;
    };
  }, []);

  return state;
}
