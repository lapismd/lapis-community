import type { ProjectForgeRepository } from "../../projects/index.js";
import {
  loadRepositoryPullRequestDiffForView,
  type ProjectRepositoryReadQueryContext,
} from "./project-repository-read-query.js";
import type {
  ProjectRepositoryViewInput,
  ProjectRepositoryViewResult,
} from "./project-repository-view-query.js";

/** A review comparison has an owner even on an aggregate, non-browsing route. */
export async function loadProjectReviewComparison(
  input: ProjectRepositoryViewInput,
  result: ProjectRepositoryViewResult,
  repositories: readonly ProjectForgeRepository[],
  fallbackRepository: string | undefined,
  signal: AbortSignal,
  context?: ProjectRepositoryReadQueryContext,
): Promise<void> {
  if (input.pullRequestSurface !== "reviews" || !input.pullRequestId) return;
  const repository =
    input.pullRequestRepositoryCoordinate || fallbackRepository;
  if (
    !repository ||
    !repositories.some(
      (candidate) => candidate.address.coordinate === repository,
    )
  )
    return;
  if (input.projectCoordinate) {
    const project = input.catalog.projects.find(
      (candidate) => candidate.address.coordinate === input.projectCoordinate,
    );
    if (
      !project?.repositories.some(
        (reference) => reference.coordinate === repository,
      )
    )
      return;
  }
  try {
    result.pullRequestDiff = await loadRepositoryPullRequestDiffForView({
      context,
      session: input.session,
      repository,
      pullRequestId: input.pullRequestId,
      signal,
    });
  } catch (cause) {
    if (signal.aborted) throw cause;
    result.pullRequestDiffError =
      cause instanceof Error
        ? cause.message
        : "The pull request diff could not be loaded";
  }
}
