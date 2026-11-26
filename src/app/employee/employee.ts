import { ChangeDetectorRef, Component } from '@angular/core';
import { EmployeeService } from '../services/employee-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeModel } from '../models/employeeModel';
import { LoginService } from '../services/login-service';

@Component({
  imports: [CommonModule,FormsModule],
  selector: 'app-employee',
  styleUrl: './employee.scss',
  templateUrl: './employee.html',
})
export class Employee {
  employeeList:EmployeeModel[]=[];
  newEmployee:EmployeeModel=new EmployeeModel();
  editEmployee:EmployeeModel=new EmployeeModel();
  constructor(private employeeService: EmployeeService,private cdr:ChangeDetectorRef, public loginService: LoginService){}
  GetAll(){
    this.employeeService.GetAllEmployees().subscribe(
      (response)=>{
       this.employeeList = response;
       console.log(this.employeeList)
       this.cdr.detectChanges();
      },
      (error)=>{
          console.error("Error while fetching Employees:",error);
      }
    );
  }
  ngOnInit(){
    if(sessionStorage.getItem('currentUser')==null){
      alert("Please login first");
      window.location.href = "/login";
    }
    this.GetAll();
  }
  saveClick() {
    console.log(this.newEmployee);

    this.employeeService.SaveEmployee(this.newEmployee).subscribe(
      (response) => {
        alert("Employee saved successfully");
        this.GetAll();
        this.cdr.detectChanges();
        this.ClearRec();
      },
      (error) => {
        console.log(error);
        alert("Error while saving employee");
      }
    );
  }

  ClearRec() {
    this.newEmployee.name = "";
    this.newEmployee.address = "";
    this.newEmployee.salary = 0;
  }

  editClick(emp: EmployeeModel) {
    this.editEmployee = { ...emp };
  }

  updateClick() {
    console.log(this.editEmployee);

    this.employeeService.UpdateEmployee(this.editEmployee).subscribe(
      (response) => {
        alert("Employee updated successfully");
        this.GetAll();
      },
      (error) => {
        console.log(error);
        alert("Error while updating employee");
      }
    );
  }
  Delete(id: number) {
    if (confirm("Are you sure you want to delete this employee?")) {
      this.employeeService.DeleteEmployee(id).subscribe(
        (response) => {
          alert("Employee deleted successfully");
          this.GetAll();
        },
        (error) => {
          console.log(error);
          alert("Error while deleting employee");
        }
      );
    }
  }
}
