import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../model/Istudent';
import { studetnData } from '../../const/studentData';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  editObjToPatch !: Istudent;

  studentArr !: Istudent[]

  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
    this.studentArr = studetnData
  }
  getNewStudent(newObj : Istudent){
    this.studentArr.unshift(newObj)
    this._snackbar.openSnackbar(`Student with id ${newObj.stdId} is added Successfully...!`)

  }
  getEditObj(editObj : Istudent){
    this.editObjToPatch = editObj;

  }
  getUpdatedObj(updatedObj : Istudent){
    let  GETINDEX = this.studentArr.findIndex(s => s.stdId=== updatedObj.stdId);
    this.studentArr[GETINDEX] = updatedObj;
     this._snackbar.openSnackbar(`Student with id ${updatedObj.stdId} is updated Successfully...!`)

  }
  getRemoveStd(removeId : number){
    let GETINDEX  = this.studentArr.findIndex(s => s.stdId === removeId);
    this.studentArr.splice(GETINDEX,1);
     this._snackbar.openSnackbar(`Student with id ${removeId} is removed Successfully...!`)

  }

}
