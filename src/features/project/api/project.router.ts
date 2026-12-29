import {
  listProjectExperiencesProcedure,
  listProjectProcedure,
  projectDetailsProcedure,
  projectImpl,
} from "./project.procedure";

export const projectRouter = projectImpl.router({
  list: listProjectProcedure,
  experiences: listProjectExperiencesProcedure,
  details: projectDetailsProcedure,
});
