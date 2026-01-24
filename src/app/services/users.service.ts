import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../interfaces/User';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  constructor(private http: HttpClient){}
  url = "http://localhost:3000/users";

  GetDymamicUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.url);
  }

  GetDymamicUser(id: string): Observable<User> {
    const getUrl = `${this.url}/${id}`;
    return this.http.get<User>(getUrl);
  }

  SaveUser(user: User) : Observable<User> {
    return this.http.post<User>(this.url, user);
  }

  UpdateUser(user: User) : Observable<User> {
    const updateUrl = `${this.url}/${user.id}`;
    return this.http.put<User>(updateUrl, user);
  }

  DeleteUser(id: string) : Observable<User> {
    const deleteUrl = this.url + "/" + id;
    return this.http.delete<User>(deleteUrl);
  }
}
