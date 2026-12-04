/** Facts the public pages state, in one place so they never disagree. Source: the repo README. */
export const SITE = {
  name: "MicrOps",
  tagline: "Paste a repo. Get a running service.",
  description: "Paste a Git repo and MicrOps builds it and runs it on AWS, with live logs and no pipeline config to write.",
  languages: ["Node", "Python", "Go", "Java"],
  repo: "https://github.com/codesbysaravana/microps",
} as const;
