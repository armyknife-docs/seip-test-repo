export interface Project {
  id: string;
  name: string;
  description: string;
  owner: string;
  contributors: string[];
  createdAt: Date;
}

export class ProjectManager {
  private projects: Map<string, Project> = new Map();

  createProject(project: Project): void {
    this.projects.set(project.id, project);
  }

  getProject(id: string): Project | undefined {
    return this.projects.get(id);
  }

  addContributor(projectId: string, userId: string): boolean {
    const project = this.projects.get(projectId);
    if (!project) return false;
    if (!project.contributors.includes(userId)) {
      project.contributors.push(userId);
    }
    return true;
  }
}
