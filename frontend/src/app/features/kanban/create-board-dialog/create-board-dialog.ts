import { Component, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatDialogActions, MatDialogContent, MatDialogTitle } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { BoardService } from "../services/board-service";
import { CreateBoardCommand } from "../board.model";
import { HttpErrorResponse } from "@angular/common/http";

@Component({
  selector: 'create-board-dialog',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, FormsModule, MatButtonModule, MatDialogTitle, MatDialogContent, MatDialogActions],
  templateUrl: './create-board-dialog.html',
  styleUrl: './create-board-dialog.scss'
})
export class CreateBoardDialog {
  boardName = "";
  projectId = "";

  private readonly boardService = inject(BoardService);

  onCreateBoard(): void {
    console.log("onCreateBoard() called");
    
    const command: CreateBoardCommand = {
      name: this.boardName,
      projectId: this.projectId,
    }
    this.boardService.createBoard(command).subscribe({
      next: (data) => {

      },
      error: (err: HttpErrorResponse) => {
        console.error(err);
      }
    });
  }
}