import { Component} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-jokes-card',
  imports: [NgClass],
  templateUrl: './jokes-card.html',
  styleUrl: './jokes-card.css'
})
export class JokesCard { 

  // Component properties
  joke: {type:string,setup:string,punchline:string,id:number}={type:"",setup:"",punchline:"",id:0}
  showPunchline:boolean = false;
  loading = false;

  // Component methods
  constructor(private api:HttpClient){
    console.log("joke-card component created")
    this.getData();
    
  }

  getData(){
    this.loading=true;
    this.api.get("https://official-joke-api.appspot.com/random_joke").subscribe((data:any)=>{
    this.joke=data;
    console.log(this.joke);
    this.showPunchline = false;
    this.loading=false;
  })
  }
  show(){
    this.showPunchline =! this.showPunchline;
  }
  hide(){
    this.showPunchline =! this.showPunchline;
  }
}
