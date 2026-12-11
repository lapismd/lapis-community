import { describe, expect, it, vi } from "vitest";

import {
  createProjectStoryDataSource,
  createProjectStoryFixture,
  projectStoryRepositoryCoordinate,
} from "../community-projects/story-fixtures.js";

import { loadProjectRepositoryView } from "./project-repository-view-query.js";
import { projectRepositoryViewQueryTarget } from "./project-repository-view-target.js";
import { communityProjectQueryKeys } from "./project-query-keys.js";

function abortSignal(): AbortSignal {
  return new AbortController().signal;
}

describe("loadProjectRepositoryView", () => {
  async function aggregateReview() {
    const fixture = createProjectStoryFixture("query-review");
    const source = createProjectStoryDataSource(
      "query-review",
      "walgit",
      false,
    );
    const session = await source.open({ relayUrl: "wss://relay.example" });
    return {
      fixture,
      input: {
        catalog: await session.loadCatalog(),
        session,
        identityAvailable: false,
        overviewSurface: "reviews" as const,
        pullRequestSurface: "reviews" as const,
        pullRequestId: fixture.pullRequest.root.id,
        pullRequestRepositoryCoordinate: projectStoryRepositoryCoordinate,
        requestedRepositoryBranch: "",
        requestedRepositoryBranchOwner: "",
        inlineProjectFilesSheetOpen: false,
      },
    };
  }

  it("loads a selected aggregate review diff without inventing a browsing repository", async () => {
    const { input, fixture } = await aggregateReview();
    const loadDiff = vi.spyOn(input.session, "loadPullRequestDiff");
    const loadTree = vi.spyOn(input.session, "loadTree");
    const signal = abortSignal();
    const result = await loadProjectRepositoryView(input, signal);
    expect(result.pullRequestDiff).toEqual(fixture.diff);
    expect(loadDiff).toHaveBeenCalledWith(fixture.pullRequest.root.id, {
      signal,
    });
    expect(loadTree).not.toHaveBeenCalled();
    expect(result.sourceRepositoryCoordinate).toBe("");
    expect(result.tree).toBeUndefined();
    expect(result.commits).toEqual([]);
  });

  it("isolates review ownership in the aggregate view cache", async () => {
    const { input } = await aggregateReview();
    const scope = {
      communityId: "community",
      identityPubkey: "viewer",
      relayUrls: ["wss://relay.example"],
    };
    const key = (value: typeof input) =>
      communityProjectQueryKeys.repositoryView(
        scope,
        projectRepositoryViewQueryTarget(value),
      );
    expect(key(input)).not.toEqual(
      key({ ...input, pullRequestRepositoryCoordinate: "30617:another:repo" }),
    );
    expect(key(input)).not.toEqual(
      key({ ...input, pullRequestRepositoryCoordinate: "" }),
    );
  });

  it("does not read an unselected, stale or out-of-scope review repository", async () => {
    const { input } = await aggregateReview();
    const loadDiff = vi.spyOn(input.session, "loadPullRequestDiff");
    for (const changes of [
      { pullRequestId: "" },
      { pullRequestRepositoryCoordinate: "30617:unknown:removed" },
      { projectCoordinate: "30621:unknown:removed" },
      {
        catalog: {
          ...input.catalog,
          projects: input.catalog.projects.map((project) => ({
            ...project,
            repositories: [],
          })),
        },
        projectCoordinate: input.catalog.projects[0]!.address.coordinate,
      },
    ]) {
      const result = await loadProjectRepositoryView(
        { ...input, ...changes },
        abortSignal(),
      );
      expect(result.pullRequestDiff).toBeUndefined();
    }
    expect(loadDiff).not.toHaveBeenCalled();
  });

  it("does not surface a capability error when capabilities were not requested", async () => {
    const source = createProjectStoryDataSource("query-view", "walgit", false);
    const session = await source.open({ relayUrl: "wss://relay.example" });
    const catalog = await session.loadCatalog();
    const result = await loadProjectRepositoryView(
      {
        catalog,
        session,
        identityAvailable: false,
        repositoryCoordinate: projectStoryRepositoryCoordinate,
        surface: "files",
        overviewSurface: "activity",
        pullRequestId: "",
        requestedRepositoryBranch: "main",
        requestedRepositoryBranchOwner: projectStoryRepositoryCoordinate,
        inlineProjectFilesSheetOpen: false,
        filesRouteRevision: "main",
      },
      abortSignal(),
    );
    expect(result.sourceError).toBe("");
    expect(
      result.tree?.entries.map((entry) => entry.path ?? entry.name),
    ).toEqual(["README.md", "src/app.ts", "src/index.ts"]);
  });
});
