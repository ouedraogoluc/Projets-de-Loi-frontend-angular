import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { AddEmployeeComponent } from '../add-employee/add-employee.component';
import { Employee } from '../../model/Employee';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../service/employee.service';
import { Subscription } from 'rxjs';
import { deleteEmployee, loadEmployee } from '../../store/Employee.Action';
import { Store } from '@ngrx/store';
import { getEmpList } from '../../store/Employee.Selector';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    MatTableModule,
    CommonModule,
  ],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css',
})
export class EmployeeComponent implements OnInit, OnDestroy {
  empList: Employee[] = [];
  dataSource!: MatTableDataSource<Employee>;
  displayedColumns: string[] = [
    'id',
    'name',
    'role',
    'doj',
    'salary',
    'action',
  ];
  subscription = new Subscription();

  // constructor(private dialog: MatDialog, private service: EmployeeService) {
  //   console.log('EmployeeComponent');
  // }



  constructor(private dialog: MatDialog, private store: Store
  ) {

  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
  ngOnInit(): void {
    this.GetallEmployee();
  }

  GetallEmployee() {
    // let sub = this.service.getAllEmployees().subscribe((data) => {
    //   this.empList = data;
    //   this.dataSource = new MatTableDataSource(this.empList);
    // });
    // this.subscription.add(sub);

    this.store.dispatch(loadEmployee())
    this.store.select(getEmpList).subscribe(item => {
      this.empList = item;
      this.dataSource = new MatTableDataSource(this.empList);
    })

  }

  AddEmployee() {
    this.openpopup(0);
  }

  DeleteEmployee(empId: number) {
   if(confirm('Are you sure to delete this record ?')){

    // let sub = this.service.deleteEmployee(empId).subscribe((data) => {
    //   this.GetallEmployee();
    // });
    // this.subscription.add(sub);

      this.store.dispatch(deleteEmployee({empId:empId}));

   }
  }

  EditEmployee(empId: number) {
    this.openpopup(empId);
  }
  openpopup(empid: number) {
    this.dialog.open(AddEmployeeComponent, {
      width: '50%',
      exitAnimationDuration: '1000ms',
      enterAnimationDuration: '1000ms',
      data: {
        'code': empid
      }
    }).afterClosed().subscribe(o => {
      this.GetallEmployee();
    });
  }



}
