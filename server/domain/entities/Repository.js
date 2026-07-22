export class Repository {
  constructor({ name, type, description, repositoryLink, status = "Available", merged = false, mergedBy = null, mergedByEmail = null, mergedAt = null }) {
    this.name = name.trim().toLowerCase();
    this.type = type;
    this.description = description ? description.trim() : "";
    this.repositoryLink = repositoryLink;
    this.status = status;
    this.merged = merged;
    this.mergedBy = mergedBy;
    this.mergedByEmail = mergedByEmail;
    this.mergedAt = mergedAt;
  }
}
