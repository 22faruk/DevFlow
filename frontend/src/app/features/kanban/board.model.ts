export interface BoardDto {
  id: string;
  name: string;
}

export interface CreateBoardCommand {
  name: string;
  projectId: string;
}