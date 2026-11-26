import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { EmployeeModel } from '../models/employeeModel';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
    constructor(private httpClient:HttpClient){}
    GetAllEmployees(){
        return this.httpClient.get<any>("https://localhost:7170/api/employee");
    }
    SaveEmployee(employee:EmployeeModel):Observable<any>
    {
        return this.httpClient.post<any>("https://localhost:7170/api/employee",employee);
    }
    UpdateEmployee(employee:EmployeeModel):Observable<any>
    {
        return this.httpClient.put<any>("https://localhost:7170/api/employee",employee);
    }
    DeleteEmployee(id:number):Observable<any>{
        return this.httpClient.delete<any>("https://localhost:7170/api/employee/"+id);
    }
}
