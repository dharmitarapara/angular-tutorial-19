import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  constructor(private http: HttpClient){}

  GetDymamicPosts(){
    const url = "http://localhost:3000/posts";
    return this.http.get(url);
  }
}
