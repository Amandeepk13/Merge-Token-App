export class GetAllRepositories {
  constructor(repositoryService) {
  
    this.repositoryService = repositoryService;
  }

  async run() {
    return await this.repositoryService.getAll();
  }
}