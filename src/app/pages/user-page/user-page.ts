import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../../services/apiservice';

@Component({
  selector: 'app-user-page',
  imports: [],
  templateUrl: './user-page.html',
  styleUrl: './user-page.css',
})
export class UserPage implements OnInit {
  users:any[]=[]
  constructor(private api:Apiservice){}

  ngOnInit(): void {
    this.getUser()
  }

  getUser(){
    this.api.getUserDetailAPI().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.users=res.results
        

        
      },
      error:(err:any)=>{
        console.log("Error in fetching"+err);
        
      }
      
    })
  }

}
