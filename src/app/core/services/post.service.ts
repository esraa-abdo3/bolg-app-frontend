import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { PostsResponse, SinglePostResponse } from '../../shared/models/post.model';

@Injectable({ providedIn: 'root' })
export class PostService {
  private http: HttpClient = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/v1/posts`;

  getMyFeed(page = 1, limit = 10): Observable<PostsResponse> {
    const params = new HttpParams().set('page', page).set('limit', limit);
    return this.http.get<PostsResponse>(`${this.apiUrl}/me`, { params });
  }

  getAllPosts(page = 1, limit = 10): Observable<PostsResponse> {
    const params = new HttpParams().set('page', page).set('limit', limit);
    return this.http.get<PostsResponse>(`${this.apiUrl}`, { params });
  }

  getPostById(id: string): Observable<SinglePostResponse> {
    return this.http.get<SinglePostResponse>(`${this.apiUrl}/${id}`);
  }

  createPost(formData: FormData): Observable<SinglePostResponse> {
    return this.http.post<SinglePostResponse>(`${this.apiUrl}`, formData);
  }

  updatePost(id: string, formData: FormData): Observable<SinglePostResponse> {
    return this.http.put<SinglePostResponse>(`${this.apiUrl}/${id}`, formData);
  }

  deletePost(id: string): Observable<{ status: string; msg: string }> {
    return this.http.delete<{ status: string; msg: string }>(`${this.apiUrl}/${id}`);
  }
}
